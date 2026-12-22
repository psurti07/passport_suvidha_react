import { Suspense } from "react";
import VerificationClient from "../details-verification/VerificationClient";

export default function DetailsVerificationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          Loading verification page...
        </div>
      }
    >
      <VerificationClient />
    </Suspense>
  );
}
