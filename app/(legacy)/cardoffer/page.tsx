"use client";

import Script from "next/script";
import { useState, useEffect } from "react";
import axiosServer from "@/lib/axiosServer";
import { OfferLanding } from "@/components/redesign/pending/OfferLanding";

/*
 * cardoffer — logic unchanged from the original page (services, validation, payment
 * creation and gateway hand-off). The layout is rendered by OfferLanding in the
 * approved redesign style.
 */
const CardOfferPage = () => {

  useEffect(() => {
    const interval = setInterval(() => {
      if ((window as any).Cashfree) {
        console.log("Cashfree detected manually");
        setSdkLoaded(true);
        clearInterval(interval);
      }
    }, 500);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
  });

  const [loading, setLoading] = useState(false);
  const [sdkLoaded, setSdkLoaded] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [services, setServices] = useState<any[]>([]);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axiosServer.get("/services/passport");
        setServices(res.data.data);
      } catch (err) {
        console.error("Failed to load services", err);
      }
    };

    fetchServices();
  }, []);

  useEffect(() => {
    if (services.length > 0) {
      setSelectedService(services[0].service_code);
    }
  }, [services]);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isValid =
    formData.fullName &&
    formData.email &&
    formData.mobile.length === 10 &&
    selectedService;

  const checkPaymentStatus = (order_id: string) => {
    let attempts = 0;

    const interval = setInterval(async () => {
      attempts++;

      try {
        const res = await axiosServer.get("/check-payment-status", {
          params: { order_id },
        });

        const status = res.data.status;

        // console.log("PAYMENT STATUS =>", status);

        if (status === "success") {
          clearInterval(interval);

          window.location.href = `/cardoffer-response?order_id=${order_id}&status=success`;

          return;
        }

        if (status === "failed") {
          clearInterval(interval);

          window.location.reload();

          // window.location.href = `/cardoffer-response?order_id=${order_id}&status=failed`;

          return;
        }

        if (status === "pending") {
          setErrorMessage("Waiting for payment confirmation...");
          window.location.reload();
        }
      } catch (err) {
        console.error("STATUS CHECK ERROR", err);
      }

      if (attempts >= 30) {
        clearInterval(interval);
        window.location.reload();
        // window.location.href = `/cardoffer-response?order_id=${order_id}&status=timeout`;
      }
    }, 2000);
  };

  const selectedServiceData = services.find(
    (s) => s.service_code === selectedService,
  );

  const handleSubmit = async () => {
    if (!isValid) return;

    if (!sdkLoaded) {
      alert("Payment system loading... please wait");
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const { data } = await axiosServer.post("/create-payment", {
        fullName: formData.fullName,
        email: formData.email,
        mobile: formData.mobile,
        service_code: selectedServiceData.service_code,
        amount: selectedServiceData.service_total_amount,
        offer_type: "card_offer",
        type: "offer",
      });

      if (!data.success) {
        setErrorMessage(data.message || "Payment failed");
        setLoading(false);
        return;
      }

      const cashfree = new (window as any).Cashfree({
        mode: process.env.NEXT_PUBLIC_CASHFREE_MODE || "sandbox",
      });

      const checkoutOptions = {
        paymentSessionId: String(data.payment_session_id).trim(),
        redirectTarget: "_modal",
      };

      const result = await cashfree.checkout(checkoutOptions);

      console.log("CASHFREE RESULT", result);

      setErrorMessage("Checking payment status...");

      checkPaymentStatus(data.order_id);
    } catch (error: any) {
      // console.error("PAYMENT ERROR", error);

      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong. Please try again.";

      setErrorMessage(msg);

      setLoading(false);
    }
  };

  return (
    <>
      <Script
        src="https://sdk.cashfree.com/js/v3/cashfree.js"
        strategy="lazyOnload"
        onLoad={() => {
          setSdkLoaded(true);
        }}
      />
      <OfferLanding
        offer="cardoffer"
        services={services}
        selectedService={selectedService}
        onSelectService={setSelectedService}
        formData={formData}
        onChange={handleChange}
        onMobileChange={(e) => {
          const value = e.target.value.replace(/[^\d]/g, "");
          e.target.value = value;
          handleChange(e);
        }}
        errorMessage={errorMessage}
        loading={loading}
        isValid={!!isValid}
        onSubmit={handleSubmit}
      />
    </>
  );
};

export default CardOfferPage;
