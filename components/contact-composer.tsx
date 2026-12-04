"use client";

import { useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";

type InquiryTopic =
  | "Correction or Fact Check"
  | "Submit Official AI Tool"
  | "Editorial & Partnership Inquiry"
  | "Privacy or Legal Notice";

export function ContactComposer() {
  const [topic, setTopic] = useState<InquiryTopic>("Correction or Fact Check");
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);
  const [validationError, setValidationError] = useState("");

  const buildMessageBody = () => {
    const lines = [
      `Topic: ${topic}`,
      senderName.trim() ? `From: ${senderName.trim()}` : "From: (Not provided)",
      "",
      details.trim() || "(Add message details)"
    ];
    return lines.join("\n");
  };

  const fullSubject = subject.trim()
    ? `[AI Compass — ${topic}] ${subject.trim()}`
    : `[AI Compass — ${topic}]`;

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    fullSubject
  )}&body=${encodeURIComponent(buildMessageBody())}`;

  const validateBeforeAction = () => {
    if (!details.trim() || details.trim().length < 10) {
      setValidationError(
        "Please include at least 10 characters explaining your inquiry or correction before composing."
      );
      return false;
    }
    setValidationError("");
    return true;
  };

  const handleOpenMailClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateBeforeAction()) return;
    window.location.href = mailtoHref;
  };

  const handleCopyDraft = async () => {
    if (!validateBeforeAction()) return;
    const text = `To: ${CONTACT_EMAIL}\nSubject: ${fullSubject}\n\n${buildMessageBody()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setValidationError(
        `Clipboard access was blocked by your browser. Please email ${CONTACT_EMAIL} directly.`
      );
    }
  };

  return (
    <form
      onSubmit={handleOpenMailClient}
      noValidate
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-5 rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 text-xs leading-relaxed text-blue-950 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-200">
        <strong>Static-first privacy notice:</strong> AI Compass runs as a static Cloudflare Pages
        site with zero server-side message tracking. Submitting opens your own email client or
        copies a structured draft for{" "}
        <span className="font-mono font-semibold">{CONTACT_EMAIL}</span>.
      </div>

      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-topic"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              Inquiry Topic
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value as InquiryTopic)}
              className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="Correction or Fact Check">Correction or Fact Check</option>
              <option value="Submit Official AI Tool">Submit Official AI Tool</option>
              <option value="Editorial & Partnership Inquiry">
                Editorial &amp; Partnership Inquiry
              </option>
              <option value="Privacy or Legal Notice">Privacy or Legal Notice</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              Your Name (Optional)
            </label>
            <input
              id="contact-name"
              type="text"
              maxLength={100}
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="e.g. Alex Fernando"
              className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            maxLength={150}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Brief summary of the tool, link, or question"
            className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>

        <div>
          <label
            htmlFor="contact-details"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            Message Details
          </label>
          <textarea
            id="contact-details"
            rows={5}
            maxLength={3000}
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
              if (validationError) setValidationError("");
            }}
            placeholder="Include official product URLs or specific page paths when requesting a correction or catalog update..."
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>

        {validationError && (
          <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
            {validationError}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Open in Email App
          </button>

          <button
            type="button"
            onClick={handleCopyDraft}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                Draft copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy Email Draft
              </>
            )}
          </button>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            Direct: {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </form>
  );
}
