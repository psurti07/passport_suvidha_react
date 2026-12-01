"use client";

import { useState, useEffect } from "react";
import axiosServer from "@/lib/axiosServer";
import { OfferLanding } from "@/components/redesign/pending/OfferLanding";

/*
 * bumperoffer — logic unchanged from the original page (services, validation, payment
 * creation and gateway hand-off). The layout is rendered by OfferLanding in the
 * approved redesign style.
 */
const BumperOfferPage = () => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
  });

  const [loading, setLoading] = useState(false);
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
    formData.fullName.trim().length > 0 &&
    /^\S+@\S+\.\S+$/.test(formData.email) &&
    /^[6-9]\d{9}$/.test(formData.mobile) &&
    selectedService;

  const selectedServiceData = services.find(
    (s) => s.service_code === selectedService,
  );

  const handleSubmit = async () => {
    if (!isValid || loading) return;

    setLoading(true);
    setErrorMessage(null);

    try {
      const response = await axiosServer.post("/create-payment", {
        fullName: formData.fullName,
        email: formData.email,
        mobile: formData.mobile,
        service_code: selectedServiceData.service_code,
        amount: selectedServiceData.service_total_amount,
        offer_type: "bumper_offer",
      });

      const data = response.data;

      if (!data.success) {
        setErrorMessage(data.message || "Payment creation failed");
        return;
      }

      if (data.gateway === "payu") {
        if (!data.payment_url || !data.payment_data) {
          setErrorMessage("PayU payment details not received");
          return;
        }
        const paymentForm = document.createElement("form");
        paymentForm.method = "POST";
        paymentForm.action = data.payment_url;
        Object.entries(data.payment_data).forEach(([key, value]) => {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = String(value ?? "");
          paymentForm.appendChild(input);
        });
        document.body.appendChild(paymentForm);
        paymentForm.submit();
        return;
      }

      // Keep redirect-based handling for other gateways.
      if (!data.payment_url) {
        setErrorMessage("Payment URL not received");
        return;
      }

      if (data.order_id) {
        localStorage.setItem("phonepe_order_id", data.order_id);
      }

      window.location.href = data.payment_url;
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message ?? "Unable to initiate payment",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <OfferLanding
        offer="bumperoffer"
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

export default BumperOfferPage;
