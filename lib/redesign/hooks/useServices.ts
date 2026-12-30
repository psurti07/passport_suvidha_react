"use client";

import { useEffect, useState } from "react";
import axiosServer from "@/lib/axiosServer";

export interface ApiService {
  id: number;
  service_name: string;
  service_code: string;
  service_gov_amount: number;
  service_charges: number;
  service_gst: number;
  service_total_amount: number;
}

export const useServices = () => {
  const [services, setServices] = useState<ApiService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axiosServer.get("/services/passport");
        setServices(response.data.data);
      } catch (err) {
        console.error("Failed to load service pricing", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return { services, loading, error };
};
