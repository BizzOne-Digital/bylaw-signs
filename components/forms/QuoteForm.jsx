"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import Button from "@/components/ui/Button";

const signTypes = [
  "Parking Sign",
  "Private Property Sign",
  "Fire Route Sign",
  "Safety / Notice Sign",
  "Property Management Sign",
  "Custom Sign",
  "Not Sure / Other",
];

export default function QuoteForm() {
  const searchParams = useSearchParams();
  const prefillProduct = searchParams.get("product") || "";

  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err.message);
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center text-center gap-4 py-12 border border-border rounded-xl bg-bg-soft">
        <CheckCircle2 size={40} className="text-royal" aria-hidden="true" />
        <h3 className="text-xl font-bold text-navy">Thank You</h3>
        <p className="text-sm text-text/65 max-w-sm">
          Your request has been sent. Our team will get back to you shortly
          with a quote.
        </p>
        <Button variant="secondary" showArrow={false} onClick={() => setStatus("idle")}>
          Send Another Request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      {/* Honeypot field - hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Website</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Full Name" name="fullName" required />
        <Field label="Company / Property Name" name="companyName" />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="signType" className="text-sm font-bold text-navy">
            Type of Sign
          </label>
          <select
            id="signType"
            name="signType"
            defaultValue={prefillProduct ? prefillProduct : ""}
            className="rounded-md border border-border bg-white p-3 text-sm focus:outline-none focus:border-navy"
          >
            <option value="">Select a sign type</option>
            {prefillProduct && (
              <option value={prefillProduct}>{prefillProduct}</option>
            )}
            {signTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <Field label="Approximate Quantity" name="quantity" type="text" placeholder="e.g. 5" />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="requirements" className="text-sm font-bold text-navy">
          Custom Wording / Requirements
        </label>
        <textarea
          id="requirements"
          name="requirements"
          rows={3}
          className="rounded-md border border-border bg-white p-3 text-sm focus:outline-none focus:border-navy resize-none"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-bold text-navy">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="rounded-md border border-border bg-white p-3 text-sm focus:outline-none focus:border-navy resize-none"
        />
      </div>

      {status === "error" && (
        <div className="flex items-center gap-2 text-sm text-red bg-red/5 border border-red/30 rounded-md p-3">
          <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        disabled={status === "loading"}
        showArrow={status !== "loading"}
        className="w-full sm:w-fit"
      >
        {status === "loading" ? (
          <span className="flex items-center gap-2">
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            Sending...
          </span>
        ) : (
          "Request a Quote"
        )}
      </Button>
    </form>
  );
}

function Field({ label, name, type = "text", required = false, placeholder }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-bold text-navy">
        {label}
        {required && <span className="text-red"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="rounded-md border border-border bg-white p-3 text-sm focus:outline-none focus:border-navy"
      />
    </div>
  );
}
