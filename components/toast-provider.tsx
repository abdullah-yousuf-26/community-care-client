"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "var(--color-base-200)",
          color: "var(--color-base-content)",
          border: "1px solid var(--color-base-300)",
        },
      }}
    />
  );
}
