import { useState } from "react";
import { Check, Copy, ExternalLink, Mail, Send } from "lucide-react";
import { siteContent } from "../data/content";
import { SectionHeader, SectionWrapper } from "./MotionPrimitives";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "./SocialIcons";

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID?.trim();
const EMAILJS_SERVICE = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
const EMAILJS_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
const EMAILJS_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

const hasEmailJS = Boolean(EMAILJS_SERVICE && EMAILJS_TEMPLATE && EMAILJS_KEY);
const hasFormspree = Boolean(FORMSPREE_ID);

export function Contact() {
  const { contact, identity } = siteContent;

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [statusMessage, setStatusMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${identity.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    setStatusMessage("");

    // Fallback to mailto: if neither Formspree nor EmailJS env keys are configured
    if (!hasFormspree && !hasEmailJS) {
      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${form.name.trim()}`
      );
      const body = encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
      );
      window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      setStatusMessage(
        "Your default email client has been opened with your message pre-filled."
      );
      return;
    }

    try {
      if (hasFormspree) {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) throw new Error("Form submission failed");
      } else if (hasEmailJS) {
        const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: EMAILJS_SERVICE,
            template_id: EMAILJS_TEMPLATE,
            user_id: EMAILJS_KEY,
            template_params: {
              from_name: form.name.trim(),
              from_email: form.email.trim(),
              message: form.message.trim(),
            },
          }),
        });
        if (!res.ok) throw new Error("EmailJS request failed");
      }

      setForm({ name: "", email: "", message: "" });
      setStatus("success");
      setStatusMessage("Thanks for reaching out. Your message has been sent.");
    } catch {
      setStatus("error");
      setStatusMessage(
        `Something went wrong sending the form. You can email me directly at ${identity.email}.`
      );
    }
  };

  return (
    <SectionWrapper
      id="contact"
      className="border-t border-[#17201B]/10 dark:border-[#EDF2EE]/10"
    >
      <SectionHeader eyebrow={contact.eyebrow} heading={contact.heading} />

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 space-y-6 lg:col-span-5">
          <p className="text-base leading-relaxed text-ink-muted dark:text-night-muted">
            {contact.subtext}
          </p>

          {/* Direct email + copy */}
          <div className="editorial-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest dark:text-night-accent">
              Direct Email
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${identity.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-forest dark:text-night-text dark:hover:text-night-accent"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="break-all">{identity.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#17201B]/15 bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-forest-soft dark:border-[#EDF2EE]/15 dark:bg-night-bg dark:text-night-text dark:hover:bg-forest/40"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-forest dark:text-night-accent"
                      aria-hidden="true"
                    />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social links */}
          <div className="flex flex-wrap gap-3">
            <a
              href={identity.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#17201B]/15 bg-white/60 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-forest/40 hover:text-forest dark:border-[#EDF2EE]/15 dark:bg-night-surface dark:text-night-text dark:hover:border-night-accent/40 dark:hover:text-night-accent"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
            <a
              href={identity.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#17201B]/15 bg-white/60 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-forest/40 hover:text-forest dark:border-[#EDF2EE]/15 dark:bg-night-surface dark:text-night-text dark:hover:border-night-accent/40 dark:hover:text-night-accent"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
            <a
              href={identity.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#17201B]/15 bg-white/60 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-forest/40 hover:text-forest dark:border-[#EDF2EE]/15 dark:bg-night-surface dark:text-night-text dark:hover:border-night-accent/40 dark:hover:text-night-accent"
            >
              <LeetCodeIcon className="h-4 w-4" />
              <span>LeetCode</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="min-w-0 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="editorial-card space-y-5 p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-ink dark:text-night-text"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-[#17201B]/15 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none dark:border-[#EDF2EE]/15 dark:bg-night-bg dark:text-night-text dark:placeholder:text-night-muted/50 dark:focus:border-night-accent"
                />
                {errors.name && (
                  <p
                    id="name-error"
                    className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-ink dark:text-night-text"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-[#17201B]/15 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none dark:border-[#EDF2EE]/15 dark:bg-night-bg dark:text-night-text dark:placeholder:text-night-muted/50 dark:focus:border-night-accent"
                />
                {errors.email && (
                  <p
                    id="email-error"
                    className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-ink dark:text-night-text"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message)
                    setErrors((prev) => ({ ...prev, message: "" }));
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                placeholder="Tell me about the role, internship, or project..."
                className="mt-1.5 w-full rounded-xl border border-[#17201B]/15 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none dark:border-[#EDF2EE]/15 dark:bg-night-bg dark:text-night-text dark:placeholder:text-night-muted/50 dark:focus:border-night-accent"
              />
              {errors.message && (
                <p
                  id="message-error"
                  className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                >
                  {errors.message}
                </p>
              )}
            </div>

            {status === "success" && (
              <div
                role="status"
                className="rounded-xl border border-forest/25 bg-forest-soft px-4 py-3 text-sm text-forest dark:border-night-accent/30 dark:bg-night-bg dark:text-night-accent"
              >
                {statusMessage}
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="rounded-xl border border-red-700/25 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-400/30 dark:bg-red-950/30 dark:text-red-300"
              >
                {statusMessage}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-forest-hover disabled:opacity-60 dark:bg-night-accent dark:text-night-bg dark:hover:bg-night-accent/90"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {status === "submitting"
                    ? "Sending..."
                    : hasFormspree || hasEmailJS
                      ? "Send message"
                      : "Send via email app"}
                </span>
              </button>

              {!hasFormspree && !hasEmailJS && (
                <p className="text-xs text-ink-muted dark:text-night-muted">
                  Uses your email client when form keys are unset.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}
