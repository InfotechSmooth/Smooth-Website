"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { products } from "@/lib/data";
import { webDevelopmentInterest, webProjectTypes } from "@/lib/web-development";

import { employeeRanges, smartQuoteInterest, allProductsInterest } from "@/lib/contact-options";

export default function ContactForm({ initialInterest = "" }: { initialInterest?: string }) {
  const [interest, setInterest] = useState(initialInterest);
  const isWebDevelopment = interest === webDevelopmentInterest;
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.status === 429) throw new Error("Too many requests. Please try again in a minute.");
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong");
      }
      const result = await res.json();
      if (result.emailSent === true) trackEvent("generate_lead");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="rounded-xl border border-blue-200 bg-blue-50 p-8 text-center"
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "backOut" }}
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100"
        >
          <CheckCircle2 className="h-8 w-8 text-emerald-600" />
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="mt-4 font-heading text-lg font-bold tracking-tight text-slate-900"
        >
          Thanks — we&apos;ve got your request
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="mt-2 text-sm text-slate-500"
        >
          Our team will get back to you within 24 hours.
        </motion.p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="min-w-0 space-y-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-8">
      {/* Honeypot — hidden from real visitors, catches basic bots. */}
      <div className="absolute left-[-9999px] opacity-0" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <h3 className="font-heading text-[17px] font-bold tracking-tight text-slate-900">{isWebDevelopment ? "Discuss your web development project" : "Book a Free Demo"}</h3>
      <p className="text-sm leading-relaxed text-slate-500">
        {isWebDevelopment ? "Share your project type and requirements so we can discuss the right scope and next steps." : "Tell us about your requirements and we'll set up a personalised walkthrough."}
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          name="name"
          aria-label="Full name"
          autoComplete="name"
          maxLength={100}
          required
          placeholder="Full Name"
          className="min-w-0 rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
        />
        <input
          name="company"
          aria-label="Company"
          autoComplete="organization"
          maxLength={150}
          placeholder="Company"
          className="min-w-0 rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
        />
        <input
          name="email"
          aria-label="Email address"
          autoComplete="email"
          maxLength={150}
          type="email"
          required
          placeholder="Email Address"
          className="min-w-0 rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
        />
        <input
          name="phone"
          aria-label="Phone number"
          autoComplete="tel"
          maxLength={20}
          type="tel"
          required
          placeholder="Phone Number"
          className="min-w-0 rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
        />
        <select
          name="product"
          aria-label="Product or service interest"
          value={interest}
          onChange={e => setInterest(e.currentTarget.value)}
          className="min-w-0 rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
        >
          <option value="" disabled>Product / Service Interest</option>
          {products.map((p) => (
            <option key={p.slug} value={p.name}>{p.name}</option>
          ))}
          <option value={smartQuoteInterest}>{smartQuoteInterest}</option>
          <option value={allProductsInterest}>{allProductsInterest}</option>
          <optgroup label="Custom development services">
            <option value={webDevelopmentInterest}>{webDevelopmentInterest}</option>
          </optgroup>
        </select>
        {isWebDevelopment ? (
          <select
            key="project-type"
            name="projectType"
            aria-label="Website or application project type"
            required
            defaultValue=""
            className="min-w-0 rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          >
            <option value="" disabled>Select project type</option>
            {webProjectTypes.map(type => <option key={type} value={type}>{type}</option>)}
          </select>
        ) : (
          <select
            key="employee-count"
            name="employees"
            aria-label="Number of Employees"
            defaultValue=""
            className="min-w-0 rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          >
            <option value="" disabled>Number of Employees</option>
            {employeeRanges.map((range) => <option key={range} value={range}>{range}</option>)}
          </select>
        )}
      </div>

      <textarea
        name="message"
        aria-label={isWebDevelopment ? "Project requirements" : "Message or query"}
        rows={4}
        maxLength={2000}
        required={isWebDevelopment}
        placeholder={isWebDevelopment ? "Tell us about your website, features, existing site or business goals..." : "Message / Query"}
        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
      />

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary w-full disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : isWebDevelopment ? "Send project enquiry →" : "Request Demo →"}
      </button>

      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          Response within 24 hours
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          Your data stays confidential
        </span>
      </div>
    </form>
  );
}
