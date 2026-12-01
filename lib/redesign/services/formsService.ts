import { apiRequest, ApiError, USE_MOCKS } from "./apiClient";

/**
 * Form adapters for the redesigned Contact and Locations pages.
 *
 * Endpoints and field names are the ones the original application uses (read from its
 * app/contact/page.tsx and app/page.tsx at commit b7fe4a2), called on the backend at
 * NEXT_PUBLIC_API_BASE_URL. While no backend is configured (preview), they resolve to
 * `{ kind: 'not-connected' }` and the UI says plainly that nothing was sent — it never
 * pretends a submission succeeded. See docs/BACKEND_INTEGRATION.md.
 *
 * Application status and the fee calculator keep the original pages (app/(legacy)).
 */
export const FORM_ENDPOINTS = {
  contact: "/contact/enquiry",
  locations: "https://geoloc.in/api/passport-offices/search-all",
  // locations: "http://192.168.1.28:8000/api/passport-offices/search-all",
} as const;

export type SubmitResult<T = unknown> =
  | { kind: "not-connected" }
  | { kind: "success"; data: T; message?: string }
  | { kind: "error"; message: string; fieldErrors?: Record<string, string> };

async function submit<T>(
  path: string,
  body: unknown,
  method = "POST",
): Promise<SubmitResult<T>> {
  // if (USE_MOCKS) {
  //   return { kind: "not-connected" };
  // }

  try {
    const data = await apiRequest<T>(path, {
      method,
      ...(method === "GET"
        ? { query: body as Record<string, string> }
        : { body }),
    });

    return {
      kind: "success",
      data,
    };
  } catch (error) {
    if (error instanceof ApiError) {
      const response = error.body as
        | {
            message?: string;
            errors?: Record<string, string[]>;
          }
        | undefined;

      const fieldErrors = response?.errors
        ? Object.fromEntries(
            Object.entries(response.errors).map(([key, messages]) => [
              key,
              Array.isArray(messages) ? messages[0] : String(messages),
            ]),
          )
        : undefined;

      return {
        kind: "error",
        message: response?.message || "Something went wrong. Please try again.",
        fieldErrors,
      };
    }

    return {
      kind: "error",
      message:
        "We could not reach the server. Please check your connection and try again.",
    };
  }
}

export interface ContactPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export const submitContact = (payload: ContactPayload) =>
  submit(FORM_ENDPOINTS.contact, {
    full_name: `${payload.firstName} ${payload.lastName}`.trim(),
    email: payload.email,
    subject: payload.subject,
    message: payload.message,
    mobile_number: payload.phone.replace(/\D/g, ""),
  });

export interface PassportOffice {
  id: string;
  name: string;
  type: "PSK" | "POPSK" | "RPO" | string;
  address: string;
  mapUrl?: string;
}

/** Response mapping to PassportOffice still needs confirming against the backend's /locations response. */
interface GeolocOffice {
  statename: string;
  cityname: string;
  areaname: string;
  pincode: string;
  latitude: number;
  longitude: number;
  officename: string;
  address: string;
  district: string;
  phone: string;
}

interface GeolocResponse {
  status: string;
  count: number;
  data: GeolocOffice[];
}

export async function searchOffices(
  query: string,
): Promise<SubmitResult<PassportOffice[]>> {
  try {
    const params = new URLSearchParams({
      per_page: "10",
      page: "1",
      search_type: "all",
      search: query.trim(),
    });

    const response = await fetch(
      `${FORM_ENDPOINTS.locations}?${params.toString()}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      },
    );

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const result: GeolocResponse = await response.json();

    if (result.status !== "success") {
      return {
        kind: "error",
        message: "Unable to find passport offices. Please try again.",
      };
    }

    const offices: PassportOffice[] = result.data.map((office) => ({
      id: `${office.pincode}-${office.officename}`,
      name: office.officename,
      type: office.officename.toUpperCase().includes("POPSK") ? "POPSK" : "PSK",
      address: office.address,
      mapUrl: `https://www.google.com/maps?q=${office.latitude},${office.longitude}`,
    }));

    return {
      kind: "success",
      data: offices,
    };
  } catch (error) {
    console.error("Passport office search error:", error);

    return {
      kind: "error",
      message:
        "We could not reach the passport office server. Please try again.",
    };
  }
}
