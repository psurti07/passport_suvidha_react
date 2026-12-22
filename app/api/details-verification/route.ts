import axiosServer from "@/lib/axiosServer";
import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { status, reference } = body;

    if (
      !["yes", "no"].includes(status) ||
      typeof reference !== "string" ||
      !reference.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid verification request.",
        },
        { status: 422 },
      );
    }

    const response = await axiosServer.post(
      "/details-verification/respond",
      {
        status,
        reference,
      },
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      },
    );

    return NextResponse.json(response.data, {
      status: response.status,
    });
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const statusCode = error.response?.status || 500;
      const data = error.response?.data;

      return NextResponse.json(
        {
          success: false,
          code: data?.code || null,
          status: data?.status || null,
          message:
            data?.message ||
            "Unable to verify your details. Please contact our support team.",
        },
        { status: statusCode },
      );
    }

    console.error("Details verification API error:", error);

    return NextResponse.json(
      {
        success: false,
        code: null,
        status: null,
        message:
          "Something went wrong while verifying your details. Please contact our support team.",
      },
      { status: 500 },
    );
  }
}
