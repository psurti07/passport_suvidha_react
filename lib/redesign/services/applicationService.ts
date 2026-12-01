import { ApiError, apiRequest } from "./apiClient";
import { previewPricing } from "@/lib/redesign/config/applyFees";
import {
  MARRIED,
  ORGANISATION_REQUIRED_FOR,
} from "@/lib/redesign/data/applyOptions";
import {
  APPLY_DEMO_MODE,
  APPLY_PRODUCTION,
  DEMO_OTP,
  OTP_CONFIG,
  type ApplyStepId,
} from "@/lib/redesign/config/applyFlow";
import { USE_MOCKS } from "./apiClient";
import {
  serviceCodeFor,
  type ApplicationData,
  type BasicDetails,
  type FamilyDetails,
  type PersonalDetails,
  type PoliceStation,
  type ServiceCode,
  type ServicePricing,
} from "@/lib/redesign/types/application";

/**
 * Apply Now integration layer.
 *
 * The UI talks only to an `ApplicationAdapter`. Two implementations:
 *   - demoAdapter: local simulation for previews (APPLY_DEMO_MODE). Sends nothing,
 *     stores nothing, and never verifies a real identity.
 *   - httpAdapter: the original application's contract (read from its
 *     components/passport-application/ApplicationForm.tsx at commit b7fe4a2).
 *
 * Paths starting with /api/ are this app's own route handlers (app/api/**), which
 * forward to the Laravel backend at NEXT_PUBLIC_API_BASE_URL. The others are called
 * on the backend directly, as the original application does. Payloads and responses
 * are mapped in one place below. See docs/BACKEND_INTEGRATION.md.
 */
export const APPLY_ENDPOINTS = {
  /** Same-origin route handlers (app/api) */
  sendOtp: "/api/otp/send",
  verifyOtp: "/api/otp/verify",
  createCustomer: "/api/customers/create",
  familyDetails: "/api/customer/family-details",
  personalDetails: "/api/customer/personal-details",
  policeStations: "/api/police-stations",
  /** Backend (NEXT_PUBLIC_API_BASE_URL) */
  checkUser: "/check-user",
  servicePricing: "/services/passport",
  createPaymentOrder: "/create-order",
  verifyPayment: "/verify-payment",
  paymentFailed: "/payment-failed",
} as const;

/** Same-origin route handlers are called without the backend base URL. */
const local = { sameOrigin: true } as const;

export type ApplyErrorCode =
  | "invalid-otp"
  | "expired-otp"
  | "validation"
  | "session-expired"
  | "network"
  | "not-connected"
  | "unknown";

export type ApplyResult<T = undefined> =
  | { ok: true; data: T }
  | {
      ok: false;
      code: ApplyErrorCode;
      message: string;
      fieldErrors?: Record<string, string>;
    };

export interface ApplicationAdapter {
  /** True for the local demo implementation; the UI shows short test notes beside OTP and payment. */
  readonly demo: boolean;
  sendOtp(
    basic: BasicDetails,
  ): Promise<ApplyResult<{ resendAfterSeconds: number }>>;
  /** Verifies the code and registers the applicant. Returns the step to continue from. */
  verifyOtp(
    basic: BasicDetails,
    otp: string,
  ): Promise<ApplyResult<{ nextStep: ApplyStepId }>>;
  /** Saves changed basic details (same mobile number) when editing from Review & Pay. */
  updateBasicDetails(basic: BasicDetails): Promise<ApplyResult>;
  saveFamilyDetails(family: FamilyDetails): Promise<ApplyResult>;
  /** `isPsGovEmp` (from family details) is sent again with personal details, as the original form does. */
  savePersonalDetails(
    personal: PersonalDetails,
    extra: Pick<FamilyDetails, "isPsGovEmp">,
  ): Promise<ApplyResult>;
  getPoliceStations(pinCode: string): Promise<ApplyResult<PoliceStation[]>>;
  /** Demo mode returns the confirmed fees from config/applyFees.ts; `null` while they are unconfirmed (shown as "To be confirmed"). Was: preview fees; `null` when unknown. */
  getServicePricing(
    code: ServiceCode,
  ): Promise<ApplyResult<ServicePricing | null>>;
  /** Starts payment with the backend's gateway. Not implemented in this frontend. */
  // startPayment(
  //   basic: BasicDetails,
  // ): Promise<ApplyResult<{ redirectUrl?: string }>>;
  startPayment(
    basic: BasicDetails,
  ): Promise<ApplyResult<{ redirectUrl?: string; checkoutOpened?: boolean }>>;
  beginRegistration(
    basic: BasicDetails,
  ): Promise<ApplyResult<BeginRegistrationResult>>;
}

const ok = <T>(data: T): ApplyResult<T> => ({ ok: true, data });
const fail = (
  code: ApplyErrorCode,
  message: string,
  fieldErrors?: Record<string, string>,
): ApplyResult<never> => ({
  ok: false,
  code,
  message,
  fieldErrors,
});

/* ------------------------------------------------------------------ demo -- */

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const demoAdapter: ApplicationAdapter = {
  demo: true,

  async beginRegistration() {
    await wait(500);

    return ok({
      verified: false,
      nextStep: "verify",
    });
  },

  async sendOtp() {
    await wait(700);
    return ok({ resendAfterSeconds: OTP_CONFIG.resendAfterSeconds });
  },
  async verifyOtp(_basic, otp) {
    await wait(800);
    if (otp === DEMO_OTP.valid) return ok({ nextStep: "family" as const });
    if (otp === DEMO_OTP.expired)
      return fail(
        "expired-otp",
        "This code has expired. Please request a new one.",
      );
    return fail(
      "invalid-otp",
      "That code is not correct. Please check and try again.",
    );
  },
  async updateBasicDetails() {
    await wait(400);
    return ok(undefined);
  },
  async saveFamilyDetails() {
    await wait(500);
    return ok(undefined);
  },
  async savePersonalDetails() {
    await wait(500);
    return ok(undefined);
  },
  async getPoliceStations() {
    await wait(400);
    return ok([
      { id: "sample-1", name: "Sample police station 1" },
      { id: "sample-2", name: "Sample police station 2" },
    ]);
  },
  async getServicePricing(code) {
    await wait(300);
    return ok(previewPricing(code));
  },
  async startPayment() {
    await wait(500);
    return fail("not-connected", "Online payment is not connected.");
  },
};

/* ------------------------------------------------------------------ http -- */

/** Session token from the verify step. Kept in memory only — never persisted. */
let sessionToken: string | null = null;
const auth = (): Record<string, string> =>
  sessionToken ? { Authorization: `Bearer ${sessionToken}` } : {};

type RazorpayOrder = {
  id: string;
  amount: number;
  currency?: string;
  name?: string;
  email?: string;
  mobile?: string;
};

type RazorpayResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type RazorpayFailureResponse = {
  error: {
    metadata?: {
      order_id?: string;
      payment_id?: string;
    };
    description?: string;
  };
};

type RazorpayOptions = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  handler: (response: RazorpayResponse) => void | Promise<void>;
  modal: {
    escape: boolean;
    ondismiss: () => void;
  };
};

type RazorpayInstance = {
  open: () => void;
  on: (
    event: "payment.failed",
    callback: (response: RazorpayFailureResponse) => void,
  ) => void;
};

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

let razorpayScriptPromise: Promise<boolean> | null = null;

function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === "undefined") {
    return Promise.resolve(false);
  }

  if (window.Razorpay) {
    return Promise.resolve(true);
  }

  // Reuse an in-progress script load rather than adding duplicate scripts.
  if (razorpayScriptPromise) {
    return razorpayScriptPromise;
  }

  razorpayScriptPromise = new Promise<boolean>((resolve) => {
    let script = document.getElementById(
      "razorpay-script",
    ) as HTMLScriptElement | null;

    const finish = (loaded: boolean) => {
      if (loaded && window.Razorpay) {
        resolve(true);
      } else {
        razorpayScriptPromise = null;
        resolve(false);
      }
    };

    if (script) {
      script.addEventListener("load", () => finish(true), { once: true });
      script.addEventListener("error", () => finish(false), { once: true });

      // Handles an existing script that has already completed loading.
      if (window.Razorpay) finish(true);
      return;
    }

    script = document.createElement("script");
    script.id = "razorpay-script";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;

    script.onload = () => finish(true);
    script.onerror = () => {
      script?.remove();
      finish(false);
    };

    document.body.appendChild(script);
  });

  return razorpayScriptPromise;
}

const NEXT_STEP: Record<string, ApplyStepId> = {
  otp_verification: "verify",
  family_details: "family",
  personal_details: "personal",
  payment: "review",
};

/** DD/MM/YYYY → YYYY-MM-DD. */
const isoDate = (dmy: string) => {
  const [d, m, y] = dmy.split("/");
  return `${y}-${m}-${d}`;
};

function restoreCustomer(customer: any): RestoredApplication {
  const serviceCode = customer?.service?.service_code ?? "";

  const passportType: BasicDetails["passportType"] = serviceCode.startsWith(
    "TP",
  )
    ? "tatkal"
    : serviceCode.startsWith("RP")
      ? "reissue"
      : "normal";

  const bookSize: BasicDetails["bookSize"] = serviceCode.endsWith("60")
    ? "60"
    : "36";

  const govEmployee = customer?.is_ps_gov_emp;

  return {
    basic: {
      fullName: customer?.full_name ?? "",
      email: customer?.email ?? "",
      mobile: customer?.mobile_number ?? "",
      passportType,
      bookSize,
    },

    family: {
      fatherName: customer?.father_name ?? "",
      motherName: customer?.mother_name ?? "",
      maritalStatus: customer?.marital_status ?? "",
      spouseName: customer?.spouse_name ?? "",
      isPsGovEmp:
        govEmployee === 1 || govEmployee === "1"
          ? "1"
          : govEmployee === 0 || govEmployee === "0"
            ? "0"
            : "",
      emergencyContactName: customer?.emergency_contact_name ?? "",
      emergencyContactMobile: customer?.emergency_contact_mobile ?? "",
      emergencyContactEmail: customer?.emergency_contact_email ?? "",
    },

    personal: {
      address: customer?.address ?? "",
      zipCode: customer?.pin_code ?? "",
      city: customer?.city ?? "",
      state: customer?.state ?? "",
      isAddressPermanent:
        customer?.is_address_permanent === 1 ||
        customer?.is_address_permanent === "1" ||
        customer?.is_address_permanent === true
          ? "yes"
          : "no",
      permanentAddress: customer?.permanent_address ?? "",
      permanentPinCode: customer?.permanent_pin_code ?? "",
      permanentCity: customer?.permanent_city ?? "",
      permanentState: customer?.permanent_state ?? "",
      policeStationName: customer?.police_station_name ?? "",
      gender: customer?.gender ?? "",
      dateOfBirth: customer?.date_of_birth
        ? String(customer.date_of_birth).replace(/-/g, "/")
        : "",
      birthCity: customer?.birth_city ?? "",
      birthDistrict: customer?.birth_district ?? "",
      birthState: customer?.birth_state ?? "",
      educationQualification: customer?.education_qualification ?? "",
      employmentType: customer?.employment_type ?? "",
      organisationName: customer?.organisation_name ?? "",
    },
  };
}

/** Backend field name → form field name (snake_case → camelCase, plus renamed fields). */
const RENAMED: Record<string, string> = {
  mobile_number: "mobile",
  service_code: "passportType",
  name: "fullName",
};
const formField = (k: string) =>
  RENAMED[k] ?? k.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase());

function toFailure(err: unknown): ApplyResult<never> {
  if (err instanceof ApiError) {
    const body = err.body as
      | { message?: string; errors?: Record<string, string[]> }
      | undefined;
    const fieldErrors = body?.errors
      ? Object.fromEntries(
          Object.entries(body.errors).map(([k, v]) => [formField(k), v[0]]),
        )
      : undefined;
    if (err.status === 401)
      return fail(
        "session-expired",
        "Your session has expired. Please verify your mobile number again.",
      );
    if (err.status === 422)
      return fail(
        "validation",
        body?.message ?? "Please check the highlighted details.",
        fieldErrors,
      );
    return fail(
      "unknown",
      body?.message ?? "Something went wrong. Please try again.",
      fieldErrors,
    );
  }
  return fail(
    "network",
    "We could not reach the server. Please check your connection and try again.",
  );
}

async function call<T>(fn: () => Promise<T>): Promise<ApplyResult<T>> {
  try {
    return ok(await fn());
  } catch (err) {
    return toFailure(err);
  }
}

export const httpAdapter: ApplicationAdapter = {
  demo: false,

  async beginRegistration(basic) {
    try {
      // 1. Check whether this applicant already exists.
      const data = await apiRequest<{
        is_lead: boolean;
        registration_step?: number | string | null;
        token?: string;
        customer?: any;
        message?: string;
      }>(APPLY_ENDPOINTS.checkUser, {
        method: "POST",
        body: {
          mobile_number: basic.mobile,
          email: basic.email,
          name: basic.fullName,
          service_code: serviceCodeFor(basic),
        },
      });

      let restored: RestoredApplication | undefined;

      // 2. Existing unpaid applicant.
      if (data.is_lead === true) {
        const customer = data.customer;

        restored = customer ? restoreCustomer(customer) : undefined;

        // Keep the token in memory.
        if (data.token) {
          sessionToken = data.token;
        }
      }

      // 3. Always verify the submitted mobile number.
      // This also protects against skipping OTP when an applicant
      // enters a different mobile number for an existing application.
      const otpResult = await call(() =>
        apiRequest(APPLY_ENDPOINTS.sendOtp, {
          ...local,
          method: "POST",
          body: {
            mobile_number: basic.mobile,
            purpose: "registration",
          },
        }),
      );

      if (!otpResult.ok) {
        return otpResult;
      }

      // 4. Continue to OTP verification.
      return ok({
        verified: false,
        nextStep: "verify",
        restored,
      });
    } catch (err) {
      return toFailure(err);
    }
  },

  async sendOtp(basic) {
    const res = await call(() =>
      apiRequest(APPLY_ENDPOINTS.sendOtp, {
        ...local,
        method: "POST",
        body: { mobile_number: basic.mobile, purpose: "registration" },
      }),
    );
    return res.ok
      ? ok({ resendAfterSeconds: OTP_CONFIG.resendAfterSeconds })
      : res;
  },
  async verifyOtp(basic, otp) {
    // 1. Check the code
    try {
      await apiRequest(APPLY_ENDPOINTS.verifyOtp, {
        ...local,
        method: "POST",
        body: { mobile_number: basic.mobile, otp, purpose: "registration" },
      });
    } catch (err) {
      if (err instanceof ApiError && err.status >= 400 && err.status < 500) {
        const body = err.body as { message?: string } | undefined;
        return fail(
          "invalid-otp",
          body?.message ??
            "That code is not correct or has expired. Please request a new one.",
        );
      }
      return toFailure(err);
    }
    // 2. Register the applicant; the response carries the session token and where to continue
    try {
      const data = await apiRequest<{
        token?: string;
        next_step?: string;
        registration_step?: number | string;
      }>(APPLY_ENDPOINTS.createCustomer, {
        ...local,
        method: "POST",
        body: {
          full_name: basic.fullName,
          email: basic.email,
          mobile_number: basic.mobile,
          // RP36 / RP60 (Re-Issue) must be confirmed with the backend before going live
          service_code: serviceCodeFor(basic),
        },
      });
      sessionToken = data.token ?? null;

      // OTP has just been successfully verified.
      // Laravel may still return otp_verification for an
      // existing lead whose registration_step is 1.
      // Do not send the applicant back to OTP.
      const backendNextStep = data.next_step ?? "";

      const nextStep: ApplyStepId =
        backendNextStep === "otp_verification"
          ? "family"
          : (NEXT_STEP[backendNextStep] ?? "family");

      return ok({ nextStep });
    } catch (err) {
      return toFailure(err);
    }
  },
  async updateBasicDetails() {
    // The original application has no confirmed endpoint for changing name, email or service after
    // registration (its /api/customer/select-service route expects different service codes and is
    // unused). Connect one here; until then the change is refused rather than silently lost.
    return fail(
      "not-connected",
      "These details cannot be changed online yet. Please call us and we will update them.",
    );
  },
  async saveFamilyDetails(f) {
    const res = await call(() =>
      apiRequest(APPLY_ENDPOINTS.familyDetails, {
        ...local,
        method: "POST",
        headers: auth(),
        body: {
          father_name: f.fatherName,
          mother_name: f.motherName,
          marital_status: f.maritalStatus,
          spouse_name: f.maritalStatus === MARRIED ? f.spouseName : "",
          is_ps_gov_emp: f.isPsGovEmp,
          emergency_contact_name: f.emergencyContactName,
          emergency_contact_mobile: f.emergencyContactMobile,
          emergency_contact_email: f.emergencyContactEmail,
        },
      }),
    );
    return res.ok ? ok(undefined) : res;
  },
  async savePersonalDetails(p, extra) {
    const permanentSame = p.isAddressPermanent === "yes";
    const res = await call(() =>
      apiRequest(APPLY_ENDPOINTS.personalDetails, {
        ...local,
        method: "POST",
        headers: auth(),
        body: {
          address: p.address,
          pin_code: p.zipCode,
          city: p.city,
          state: p.state,
          is_address_permanent: permanentSame ? 1 : 0,
          // Sent empty when the current address is also the permanent one (as the original form does)
          permanent_address: permanentSame ? "" : p.permanentAddress,
          permanent_pin_code: permanentSame ? "" : p.permanentPinCode,
          permanent_city: permanentSame ? "" : p.permanentCity,
          permanent_state: permanentSame ? "" : p.permanentState,
          police_station_name: p.policeStationName,
          gender: p.gender,
          date_of_birth: isoDate(p.dateOfBirth),
          birth_city: p.birthCity,
          birth_district: p.birthDistrict,
          birth_state: p.birthState,
          education_qualification: p.educationQualification,
          employment_type: p.employmentType,
          organisation_name: ORGANISATION_REQUIRED_FOR.includes(
            p.employmentType,
          )
            ? p.organisationName
            : "",
          is_ps_gov_emp: extra.isPsGovEmp,
        },
      }),
    );
    return res.ok ? ok(undefined) : res;
  },
  async getPoliceStations(city) {
    const res = await call(() =>
      apiRequest<Array<{ id?: string | number; name: string }>>(
        APPLY_ENDPOINTS.policeStations,
        {
          ...local,
          query: { search: city },
        },
      ),
    );

    return res.ok
      ? ok(
          (res.data ?? []).map((s, i) => ({
            id: String(s.id ?? i),
            name: s.name,
          })),
        )
      : res;
  },
  async getServicePricing(code) {
    const res = await call(() =>
      apiRequest<{
        success: boolean;
        data?: Array<{
          id: number;
          service_code: string;
          service_name: string;
          service_gov_amount: number;
          service_charges: number;
          service_gst: number;
          service_total_amount: number;
        }>;
      }>(APPLY_ENDPOINTS.servicePricing),
    );

    if (!res.ok) return res;

    const service = res.data.data?.find((item) => item.service_code === code);

    if (!service) {
      return ok(null);
    }

    return ok({
      serviceName: service.service_name,
      serviceCharge: Number(service.service_charges),
      gst: Number(service.service_gst),
      total: Number(service.service_total_amount),
      currency: "INR" as const,
    });
  },
  async startPayment(basic) {
    if (typeof window === "undefined") {
      return fail("unknown", "Payment can only be started in the browser.");
    }

    // The token is created after successful OTP verification.
    if (!sessionToken) {
      return fail(
        "session-expired",
        "Your session has expired. Please verify your mobile number again.",
      );
    }

    const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY;

    if (!razorpayKey) {
      return fail(
        "not-connected",
        "Online payment is not configured yet. Please contact us for assistance.",
      );
    }

    try {
      // 1. Create the order on your Laravel backend.
      const orderResponse = await apiRequest<any>(
        APPLY_ENDPOINTS.createPaymentOrder,
        {
          method: "POST",
          headers: auth(),
          body: {
            mobile: basic.mobile,
          },
        },
      );

      // Supports a direct order object or a response wrapped in { data: ... }.
      const order: RazorpayOrder = orderResponse?.data ?? orderResponse;

      if (
        !order ||
        typeof order.id !== "string" ||
        !order.id ||
        !Number.isFinite(Number(order.amount)) ||
        Number(order.amount) <= 0
      ) {
        return fail(
          "unknown",
          "The payment order could not be created. Please try again.",
        );
      }

      // 2. Load Razorpay Checkout.
      const loaded = await loadRazorpayScript();

      if (!loaded || !window.Razorpay) {
        return fail(
          "not-connected",
          "Unable to load the payment gateway. Please try again.",
        );
      }

      // Prevent multiple callbacks from causing multiple redirects.
      let paymentFinishing = false;

      const goToPaymentResponse = (
        status: "success" | "failed" | "cancelled",
      ) => {
        if (paymentFinishing) return;

        paymentFinishing = true;
        window.location.assign(`/payment-response?status=${status}`);
      };

      // 3. Configure Razorpay Checkout.
      const razorpay = new window.Razorpay({
        key: razorpayKey,
        amount: Number(order.amount),
        currency: order.currency || "INR",
        name: "Passport Service",
        description: "Application Fee",
        order_id: order.id,

        prefill: {
          name: order.name || basic.fullName,
          email: order.email || basic.email,
          contact: order.mobile || basic.mobile,
        },

        // 4. Verify payment on Laravel after successful checkout.
        handler: async (response) => {
          if (paymentFinishing) return;
          paymentFinishing = true;

          try {
            await apiRequest(APPLY_ENDPOINTS.verifyPayment, {
              method: "POST",
              headers: auth(),
              body: {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
            });

            window.location.assign("/payment-response?status=success");
          } catch (error) {
            console.error("Razorpay payment verification failed:", error);

            window.location.assign("/payment-response?status=failed");
          }
        },

        modal: {
          escape: false,

          // 5. Customer closes the checkout popup.
          ondismiss: () => {
            goToPaymentResponse("cancelled");
          },
        },
      });

      // 6. Handle payment failures reported by Razorpay.
      razorpay.on("payment.failed", async (response) => {
        if (paymentFinishing) return;
        paymentFinishing = true;

        try {
          const orderId = response.error.metadata?.order_id;
          const paymentId = response.error.metadata?.payment_id;

          if (orderId) {
            await apiRequest(APPLY_ENDPOINTS.paymentFailed, {
              method: "POST",
              headers: auth(),
              body: {
                razorpay_order_id: orderId,
                razorpay_payment_id: paymentId,
                reason: response.error.description || "Payment failed",
              },
            });
          }
        } catch (error) {
          console.error("Payment failure API request failed:", error);
        }

        window.location.assign("/payment-response?status=failed");
      });

      // 7. Open Razorpay.
      razorpay.open();

      return ok({ checkoutOpened: true });
    } catch (error) {
      return toFailure(error);
    }
  },
  // async startPayment() {
  // Not connected in this project. The original flow: POST /create-order (Bearer token) →
  // Razorpay checkout (NEXT_PUBLIC_RAZORPAY_KEY) → POST /verify-payment or /payment-failed →
  // /payment-response?status=success|failed|cancelled. See docs/BACKEND_INTEGRATION.md.
  //   return fail("not-connected", "Online payment is not connected yet.");
  // },
};

/**
 * Production deployment without a backend: never simulate anything, refuse every step.
 * (Reached only through a configuration mistake; customers see a truthful message.)
 */
const UNAVAILABLE =
  "Online applications are temporarily unavailable. Please call us to apply.";
const unavailable = async () => fail("not-connected", UNAVAILABLE);
const unavailableAdapter: ApplicationAdapter = {
  demo: false,
  beginRegistration: unavailable,
  sendOtp: unavailable,
  verifyOtp: unavailable,
  updateBasicDetails: unavailable,
  saveFamilyDetails: unavailable,
  savePersonalDetails: unavailable,
  getPoliceStations: unavailable,
  getServicePricing: unavailable,
  startPayment: unavailable,
};

// export const applicationAdapter: ApplicationAdapter = APPLY_DEMO_MODE
//   ? demoAdapter
//   : APPLY_PRODUCTION && USE_MOCKS
//     ? unavailableAdapter
//     : httpAdapter;

export const applicationAdapter: ApplicationAdapter = APPLY_DEMO_MODE
  ? demoAdapter
  : httpAdapter;

export type RestoredApplication = {
  basic?: Partial<BasicDetails>;
  family?: Partial<FamilyDetails>;
  personal?: Partial<PersonalDetails>;
};

export type BeginRegistrationResult = {
  verified: boolean;
  nextStep: ApplyStepId;
  restored?: RestoredApplication;
};
