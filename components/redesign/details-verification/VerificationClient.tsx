"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  Phone,
  ShieldCheck,
  XCircle,
} from "lucide-react-redesign";

import { Button } from "@/components/redesign/common/Button";
import { EmailText } from "@/components/redesign/common/EmailText";
import { site } from "@/lib/redesign/data/site";
import { cn } from "@/lib/redesign/utils/cn";
import { usePrefersReducedMotion } from "@/lib/redesign/hooks/usePrefersReducedMotion";

type VerificationState =
  | "loading"
  | "success"
  | "error"
  | "invalid"
  | "already_submitted";

function VerificationLoader() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      className="mx-auto flex flex-col items-center"
      aria-label="Verifying your details"
    >
      {/* Animated Loader */}
      <div className="relative flex h-32 w-32 items-center justify-center">
        {/* Outer rotating dashed ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-[3px] border-dashed border-navy-700/20"
          animate={reducedMotion ? {} : { rotate: 360 }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Inner rotating ring */}
        <motion.div
          className="absolute inset-3 rounded-full border-2 border-transparent border-t-gold-400 border-r-navy-700/50"
          animate={reducedMotion ? {} : { rotate: -360 }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Pulsing background */}
        <motion.div
          className="absolute inset-6 rounded-full bg-navy-700/10"
          animate={
            reducedMotion
              ? {}
              : {
                  scale: [1, 1.15, 1],
                  opacity: [0.5, 1, 0.5],
                }
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Shield icon */}
        <motion.div
          className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md"
          animate={
            reducedMotion
              ? {}
              : {
                  scale: [1, 1.08, 1],
                  y: [0, -3, 0],
                }
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ShieldCheck
            className="h-9 w-9 text-navy-700"
            strokeWidth={1.8}
            aria-hidden
          />
        </motion.div>

        {/* Orbiting dot */}
        {!reducedMotion && (
          <motion.span
            className="absolute left-1/2 top-0 h-3 w-3 rounded-full bg-gold-400 shadow-sm"
            animate={{ rotate: 360 }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              transformOrigin: "0px 64px",
            }}
          />
        )}
      </div>

      {/* Loading information */}
      <div className="mt-7 space-y-3">
        <p className="text-base font-semibold text-navy-900">
          Securing Your Verification
        </p>

        <p className="text-small text-ink-500">
          Please wait while we securely process your response.
        </p>

        {/* Animated dots */}
        <div
          className="flex items-center justify-center gap-2 pt-2"
          aria-hidden="true"
        >
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              className="h-2 w-2 rounded-full bg-navy-700"
              animate={
                reducedMotion
                  ? {}
                  : {
                      y: [0, -7, 0],
                      opacity: [0.4, 1, 0.4],
                    }
              }
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: dot * 0.15,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>

      <p className="mt-5 text-xs text-ink-500">
        Please do not close this page...
      </p>
    </div>
  );
}

export default function VerificationClient() {
  const searchParams = useSearchParams();

  const status = searchParams.get("status");
  const reference = searchParams.get("reference");

  const [verificationState, setVerificationState] =
    useState<VerificationState>("loading");

  const [message, setMessage] = useState("");

  const requestStarted = useRef(false);

  const isValidStatus = status === "yes" || status === "no";
  const isYes = status === "yes";

  const isSuccess = verificationState === "success";
  const isAlreadySubmitted = verificationState === "already_submitted";

  const isError =
    verificationState === "error" || verificationState === "invalid";

  useEffect(() => {
    if (requestStarted.current) return;

    if (!isValidStatus || !reference) {
      setVerificationState("invalid");
      setMessage(
        "This verification link is invalid or incomplete. Please contact our support team.",
      );
      return;
    }

    requestStarted.current = true;

    const verifyDetails = async () => {
      try {
        const response = await fetch("/api/details-verification", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            status,
            reference,
          }),
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          if (data.code === "ALREADY_SUBMITTED") {
            setMessage(
              data.message ||
                "You have already submitted your response. If you wish to change it, please contact our support team.",
            );

            setVerificationState("already_submitted");
            return;
          }

          throw new Error(data.message || "Unable to verify your details.");
        }

        setMessage(
          data.message ||
            (isYes
              ? "Thank you! Your details have been confirmed successfully."
              : "Thank you! We have received your response. Our team will review your details."),
        );

        setVerificationState("success");
      } catch (error: unknown) {
        setMessage(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please contact our support team.",
        );

        setVerificationState("error");
      }
    };

    verifyDetails();
  }, [status, reference, isValidStatus, isYes]);

  const pageTitle =
    verificationState === "loading"
      ? "Verifying Your Details"
      : verificationState === "invalid"
        ? "Invalid Verification Link"
        : verificationState === "already_submitted"
          ? "Response Already Submitted"
          : verificationState === "error"
            ? "Verification Unsuccessful"
            : isYes
              ? "Your Details Are Confirmed!"
              : "Your Response Has Been Received!";

  const pageDescription =
    verificationState === "loading"
      ? "Please wait while we securely process your response."
      : message;

  return (
    <section className="relative isolate overflow-hidden bg-navy-50">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-56 bg-gradient-to-b from-navy-900/[0.06] to-transparent"
      />

      <div className="container-wide flex justify-center py-12 sm:py-16 lg:py-24">
        <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line-200 bg-white shadow-lg">
          {/* Top Accent */}
          <span
            aria-hidden
            className={cn(
              "block h-1.5 w-full",
              isError
                ? "bg-danger"
                : isSuccess
                  ? "bg-gradient-to-r from-navy-700 to-gold-400"
                  : "bg-navy-700",
            )}
          />

          <div className="px-6 py-10 text-center sm:px-12 sm:py-12">
            {/* Status Icon / Loader */}
            {verificationState === "loading" ? (
              <VerificationLoader />
            ) : (
              <motion.span
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.45,
                  ease: "easeOut",
                }}
                className={cn(
                  "mx-auto flex h-20 w-20 items-center justify-center rounded-full ring-8",
                  isAlreadySubmitted
                    ? "bg-navy-50 text-navy-700 ring-navy-900/5"
                    : isSuccess
                      ? "bg-success/10 text-success ring-success/5"
                      : "bg-danger/10 text-danger ring-danger/5",
                )}
              >
                {isAlreadySubmitted ? (
                  <ShieldCheck className="h-11 w-11" aria-hidden />
                ) : isSuccess ? (
                  <CheckCircle2 className="h-11 w-11" aria-hidden />
                ) : (
                  <XCircle className="h-11 w-11" aria-hidden />
                )}
              </motion.span>
            )}

            {/* Heading */}
            <h1
              className={cn(
                "mt-7 text-h1",
                isError ? "text-danger" : "text-navy-900",
              )}
            >
              {pageTitle}
            </h1>

            {/* Description */}
            <div
              role="status"
              aria-live="polite"
              className="mx-auto mt-4 max-w-xl text-body-lg text-ink-700"
            >
              <p>{pageDescription}</p>
            </div>

            {/* Home Button */}
            {verificationState !== "loading" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: 0.1,
                }}
                className="mt-9 flex justify-center"
              >
                <Button
                  to="/"
                  variant="secondary"
                  size="lg"
                  iconRight={<ArrowRight className="h-4 w-4" aria-hidden />}
                >
                  Back to Home
                </Button>
              </motion.div>
            )}
          </div>

          {/* Contact Footer */}
          <div className="flex flex-col items-center justify-center gap-x-6 gap-y-3 border-t border-line-200 bg-paper-alt px-6 py-5 text-small text-ink-500 sm:flex-row">
            <a
              href={site.phone.href}
              className="inline-flex items-center gap-2 font-semibold text-navy-700 hover:underline"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {site.phone.display}
            </a>

            <a
              href={site.email.href}
              className="inline-flex min-w-0 items-center gap-2 font-semibold text-navy-700 hover:underline"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden />
              <EmailText email={site.email.display} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
