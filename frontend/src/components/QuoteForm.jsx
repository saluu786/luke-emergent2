import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import {
  Phone,
  Mail,
  MessageCircle,
  Loader2,
  Check,
  MapPin,
} from "lucide-react";
import { SITE } from "../site.config";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SERVICE_OPTIONS = [
  "Carpets",
  "Lino / Vinyl",
  "Luxury Vinyl Tiles (LVT)",
  "Carpet Tiles",
  "Stair Carpets & Runners",
  "Safety Flooring",
  "Floor Screeding / Preparation",
  "Subfloor Repairs / Damp Proof Membrane",
  "Uplift & Disposal",
  "Other / Not sure",
];

const PROPERTY_OPTIONS = [
  "Home",
  "Rental / Letting",
  "New Build",
  "Commercial",
  "Other",
];

export default function QuoteForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    postcode: "",
    property_type: "",
    service: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please enter your name and phone number.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || null,
        postcode: form.postcode.trim() || null,
        property_type: form.property_type || null,
        service: form.service || null,
        message: form.message.trim() || null,
      };
      await axios.post(`${API}/quote`, payload);
      setSuccess(true);
      toast.success("Thanks! We'll be in touch shortly.");
    } catch (err) {
      console.error(err);
      toast.error(
        "Couldn't send your request. Please WhatsApp or call us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="quote"
      data-testid="quote-section"
      className="section-pad bg-moffat-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Left: Contact info / QR */}
          <aside className="lg:col-span-2 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-moffat-red">
                Get in touch
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-moffat-navy mt-2 tracking-tight leading-tight">
                Free measure & quotation.
                <br />
                No obligation.
              </h2>
              <p className="mt-3 text-gray-600 text-base">
                Fill in the form and we'll be in touch — or message us straight
                on WhatsApp for the fastest reply.
              </p>
            </div>

            <div className="space-y-3">
              <a
                data-testid="contact-whatsapp"
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white border border-gray-200 hover:border-moffat-whatsapp rounded-xl p-4 transition-all hover:-translate-y-0.5 hover:shadow-md group"
              >
                <span
                  className="h-11 w-11 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: "#25d366" }}
                >
                  <MessageCircle size={20} strokeWidth={2.5} />
                </span>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    WhatsApp
                  </p>
                  <p className="font-bold text-moffat-navy">{SITE.phone}</p>
                </div>
                <span className="text-xs font-bold text-moffat-whatsapp group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>

              <a
                data-testid="contact-call"
                href={`tel:${SITE.phoneTel}`}
                className="flex items-center gap-4 bg-white border border-gray-200 hover:border-moffat-navy rounded-xl p-4 transition-all hover:-translate-y-0.5 hover:shadow-md group"
              >
                <span className="h-11 w-11 rounded-full bg-moffat-navy/10 text-moffat-navy flex items-center justify-center">
                  <Phone size={20} strokeWidth={2.5} />
                </span>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Call
                  </p>
                  <p className="font-bold text-moffat-navy">{SITE.phone}</p>
                </div>
                <span className="text-xs font-bold text-moffat-navy group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>

              <a
                data-testid="contact-email"
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-4 bg-white border border-gray-200 hover:border-moffat-red rounded-xl p-4 transition-all hover:-translate-y-0.5 hover:shadow-md group"
              >
                <span className="h-11 w-11 rounded-full bg-moffat-red/10 text-moffat-red flex items-center justify-center">
                  <Mail size={20} strokeWidth={2.5} />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Email
                  </p>
                  <p className="font-bold text-moffat-navy truncate">
                    {SITE.email}
                  </p>
                </div>
                <span className="text-xs font-bold text-moffat-red group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>

              <div className="flex items-center gap-3 px-1 pt-1 text-sm text-gray-600">
                <MapPin
                  size={16}
                  className="text-moffat-navy"
                  strokeWidth={2.5}
                />
                <span>
                  Covering <strong>{SITE.coverage}</strong>
                </span>
              </div>
            </div>

            {/* QR Code - hidden on small mobile, shown md+ */}
            <div className="hidden md:flex items-center gap-4 bg-white border border-gray-200 rounded-xl p-4">
              <img
                src={SITE.qrUrl}
                alt="WhatsApp QR code"
                className="h-24 w-24 rounded-md border border-gray-200"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-moffat-red">
                  Scan with your phone
                </p>
                <p className="font-display font-extrabold text-moffat-navy text-lg leading-tight mt-1">
                  Message us on WhatsApp
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Quickest way to get a quote.
                </p>
              </div>
            </div>
          </aside>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7 md:p-8 shadow-sm">
              {success ? (
                <div
                  data-testid="quote-success"
                  className="text-center py-10 px-4 animate-float-up"
                >
                  <div className="mx-auto h-16 w-16 rounded-full bg-moffat-whatsapp/15 text-moffat-whatsapp flex items-center justify-center">
                    <Check size={32} strokeWidth={3} />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-extrabold text-moffat-navy">
                    Thanks — we've got your request!
                  </h3>
                  <p className="mt-2 text-gray-600 max-w-md mx-auto">
                    We'll be in touch shortly to arrange your free measure &
                    quotation. For the fastest reply, message us on WhatsApp:
                  </p>
                  <a
                    data-testid="quote-success-whatsapp"
                    href={SITE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-white font-bold px-6 py-3 rounded-md"
                    style={{ backgroundColor: "#25d366" }}
                  >
                    <MessageCircle size={18} strokeWidth={2.5} />
                    WhatsApp us now
                  </a>
                </div>
              ) : (
                <form
                  data-testid="quote-form"
                  onSubmit={onSubmit}
                  className="space-y-4"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Your name *">
                      <input
                        data-testid="quote-input-name"
                        required
                        value={form.name}
                        onChange={update("name")}
                        placeholder="John Smith"
                        className={inputCls}
                        autoComplete="name"
                      />
                    </Field>
                    <Field label="Phone number *">
                      <input
                        data-testid="quote-input-phone"
                        required
                        type="tel"
                        value={form.phone}
                        onChange={update("phone")}
                        placeholder="07…"
                        className={inputCls}
                        autoComplete="tel"
                      />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Email (optional)">
                      <input
                        data-testid="quote-input-email"
                        type="email"
                        value={form.email}
                        onChange={update("email")}
                        placeholder="you@example.com"
                        className={inputCls}
                        autoComplete="email"
                      />
                    </Field>
                    <Field label="Postcode (optional)">
                      <input
                        data-testid="quote-input-postcode"
                        value={form.postcode}
                        onChange={update("postcode")}
                        placeholder="DH1 …"
                        className={inputCls}
                        autoComplete="postal-code"
                      />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Property type">
                      <select
                        data-testid="quote-input-property"
                        value={form.property_type}
                        onChange={update("property_type")}
                        className={inputCls}
                      >
                        <option value="">Select…</option>
                        {PROPERTY_OPTIONS.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Service interested in">
                      <select
                        data-testid="quote-input-service"
                        value={form.service}
                        onChange={update("service")}
                        className={inputCls}
                      >
                        <option value="">Select…</option>
                        {SERVICE_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="Tell us about the job (optional)">
                    <textarea
                      data-testid="quote-input-message"
                      value={form.message}
                      onChange={update("message")}
                      placeholder="Rough room sizes, preferred styles, timescales…"
                      rows={4}
                      className={`${inputCls} resize-y`}
                    />
                  </Field>

                  <button
                    data-testid="quote-submit"
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-moffat-red hover:bg-moffat-redDeep disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold text-base px-6 py-4 rounded-md shadow-md transition-all hover:-translate-y-0.5"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>Request My Free Quote</>
                    )}
                  </button>

                  <p className="text-xs text-gray-500 text-center">
                    By submitting you agree to be contacted about your enquiry.
                    Prefer to talk?{" "}
                    <a
                      href={SITE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-moffat-navy hover:text-moffat-red"
                    >
                      Message on WhatsApp →
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "block w-full rounded-md border border-gray-300 bg-white px-3.5 py-3 text-base text-gray-900 placeholder-gray-400 shadow-sm focus:border-moffat-navy focus:ring-2 focus:ring-moffat-navy/15 focus:outline-none transition-colors";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
        {label}
      </span>
      {children}
    </label>
  );
}
