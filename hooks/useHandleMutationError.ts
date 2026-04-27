"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "nextjs-toploader/app";
import { useQueryClient } from "@tanstack/react-query";
import { usePrimeReactToast } from "@/providers/PrimeReactToastProvider";
import Cookies from "js-cookie";

// const sampleData = {
//   "message": "Invalid agent visit",
//   "errors": {
//     "agent_visit_id": ["The check-in date must be before now."],
//     "order_date": ["The order date field is required."]
//   }
// }

interface ApiErrorResponse {
  response?: {
    status?: number;
    data?: {
      message?: string;
      error?: string;
      errors?: Record<string, string[]>; // Laravel-style validation errors
    };
  };
}

const useHandleMutationError = (error: ApiErrorResponse | Error | null) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const primeReactToast = usePrimeReactToast();

  // Memoize the error object
  const memoizedError = useMemo(() => error, [error]);

  // Utility function to check online status
  const checkInternetConnection = () => {
    if (typeof navigator !== "undefined" && "onLine" in navigator) {
      return navigator.onLine;
    }
    return true;
  };

  useEffect(() => {
    if (!memoizedError) return;

    const err = memoizedError as ApiErrorResponse;
    console.log("🚀 ~ useHandleMutationError ~ err:", err)
    const errorMessage = err?.response?.data?.message;
    const errorDetails = err?.response?.data?.errors;

    // Check if the user is offline
    const isOnline = checkInternetConnection();
    if (!isOnline) {
      primeReactToast.warn(
        "You are offline. Please check your internet connection."
      );
      return;
    }

    if (errorMessage === "Unauthenticated.") {
      // primeReactToast.warn("Session expired. Please log in again.");
      queryClient.resetQueries({ queryKey: ["logged-in-user"] });
      queryClient.removeQueries({ queryKey: ["logged-in-user"] });
      queryClient.clear();

      // Clear cookies in case of error
      Cookies.remove("access_token");
      Cookies.remove("refresh_token");
      Cookies.remove("profile");

      router.push("/");
      return;
    }

    if (errorMessage || errorDetails) {
      // ✅ Always show the top-level message (e.g. "Validation failed") if present
      if (errorMessage) {
        let additionalError = "";
        if (err?.response?.data?.error) {
          additionalError = `Error: ${err?.response?.data?.error}`;
        }
        primeReactToast.error(`${errorMessage} ${additionalError}`.trim());
      }

      // ✅ Always show field-level validation errors if present —
      //    previously this was blocked by `!errorMessage`, meaning Laravel validation
      //    errors (which always include both message + errors) were never displayed.
      //    Now we show them regardless of whether a message was also shown.
      if (errorDetails) {
        const formattedErrors = Object.entries(errorDetails)
          .map(([field, messages]) => {
            // ✅ Capitalise the field name and replace underscores with spaces for readability
            //    e.g. "start_date" → "Start Date: A Sellout assortment already covers..."
            const fieldLabel = field
              .replace(/_/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase());
            const messageText = Array.isArray(messages)
              ? messages.join(", ")
              : JSON.stringify(messages);
            return `${fieldLabel}: ${messageText}`;
          })
          .join("\n");

        primeReactToast.error(formattedErrors);
      }

      return;
    }

    if (!err?.response) {
      primeReactToast.warn(
        "Unable to connect to the server. Please check your internet connection or contact the administrator."
      );
    } else {
      primeReactToast.error("An error occurred. Please contact admin.");
    }
  }, [memoizedError]);
};

export default useHandleMutationError;