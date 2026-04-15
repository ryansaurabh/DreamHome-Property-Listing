"use client";

import { useState } from "react";
import { PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import Button from "@/components/ui/Button";

export default function ContactForm({ propertyTitle }: { propertyTitle: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: `Hi, I am interested in "${propertyTitle}". Please share more details.`,
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-border bg-white p-6 text-center">
        <div className="mb-3 text-4xl">✅</div>
        <h3 className="text-lg font-semibold text-secondary">Thank you!</h3>
        <p className="mt-1 text-sm text-muted">
          We&apos;ve received your inquiry. Our team will contact you shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-6">
      <h3 className="mb-1 text-lg font-semibold text-secondary">Interested?</h3>
      <p className="mb-4 text-sm text-muted">Get in touch with the seller</p>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Your Name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full rounded-lg border border-border px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
        <input
          type="email"
          placeholder="Email Address"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full rounded-lg border border-border px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
        <input
          type="tel"
          placeholder="Phone Number"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="w-full rounded-lg border border-border px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
        <textarea
          rows={3}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full rounded-lg border border-border px-3 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
        <Button type="submit" className="w-full" size="lg">
          <EnvelopeIcon className="mr-2 h-4 w-4" />
          Send Inquiry
        </Button>
      </form>

      <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted">
        <PhoneIcon className="h-4 w-4" />
        <span>Or call: +91 98765 43210</span>
      </div>
    </div>
  );
}
