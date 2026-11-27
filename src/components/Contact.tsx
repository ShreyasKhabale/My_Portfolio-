import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  Trophy,
} from 'lucide-react';
import { profileConfig } from '../data/portfolioData';
import { GlowingEffect } from './ui/glowing-effect';
import { ShimmerButton } from './ui/shimmer-button';
import { Magnetic } from './ui/magnetic';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface ContactProps {
  highlightLinkedInPlaceholder?: boolean;
}

export function Contact({ highlightLinkedInPlaceholder = false }: ContactProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyNote, setCopyNote] = useState<string | null>(null);

  const hasConfiguredEmail = Boolean(profileConfig.email.trim());
  const hasConfiguredLinkedIn = Boolean(profileConfig.linkedinUrl.trim());

  const handleCopyEmail = async () => {
    if (!hasConfiguredEmail) {
      setCopyNote('Configure an actual email address in portfolioData.ts to enable copying.');
      window.setTimeout(() => setCopyNote(null), 4000);
      return;
    }

    try {
      await navigator.clipboard.writeText(profileConfig.email);
      setCopied(true);
      setCopyNote('Email copied to clipboard.');
      window.setTimeout(() => {
        setCopied(false);
        setCopyNote(null);
      }, 2500);
    } catch {
      setCopyNote('Clipboard access unavailable in this browser context.');
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 350);
  };

  const resetForm = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-gradient-to-b from-[#060911] to-[#05070A]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Headline & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium text-cyan-400 mb-3">Contact</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-100 leading-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Have an idea? Let&apos;s build something meaningful.
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-8">
              Open to hackathon collaborations, software engineering discussions, and open-source
              project inquiries.
            </p>

            {/* Contact Channel Cards */}
            <div className="space-y-3">
              {/* Email Channel (Configurable Placeholder) */}
              <div className="p-4 rounded-xl bg-[#0B0F16] border border-white/[0.08]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">
                        Email {hasConfiguredEmail ? '' : '(Placeholder)'}
                      </p>
                      {hasConfiguredEmail ? (
                        <a
                          href={`mailto:${profileConfig.email}`}
                          className="text-sm font-medium text-slate-200 hover:text-cyan-300 transition-colors truncate block"
                        >
                          {profileConfig.email}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-slate-200 truncate">
                          {profileConfig.emailPlaceholder}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors shrink-0 cursor-pointer ${
                      hasConfiguredEmail
                        ? 'text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border-white/[0.1] hover:border-cyan-400/40'
                        : 'text-slate-400 bg-white/[0.02] border-white/[0.06] hover:text-slate-200'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                {copyNote && (
                  <p className="mt-2.5 text-xs text-cyan-300" role="status">
                    {copyNote}
                  </p>
                )}
              </div>

              {/* LinkedIn Channel (Configurable Placeholder) */}
              <div
                className={`p-4 rounded-xl bg-[#0B0F16] border transition-colors ${
                  highlightLinkedInPlaceholder
                    ? 'border-cyan-400/60'
                    : 'border-white/[0.08]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 shrink-0">
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">
                        LinkedIn {hasConfiguredLinkedIn ? '' : '(Placeholder)'}
                      </p>
                      <p className="text-sm font-medium text-slate-200 truncate">
                        {hasConfiguredLinkedIn
                          ? 'linkedin.com/in/shreyas-khabale-a77a81437'
                          : profileConfig.linkedinPlaceholder}
                      </p>
                    </div>
                  </div>

                  {hasConfiguredLinkedIn ? (
                    <a
                      href={profileConfig.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] hover:border-cyan-400/40 rounded-lg transition-colors shrink-0"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-[11px] text-slate-500 shrink-0">Unconfigured</span>
                  )}
                </div>
              </div>

              {/* Active GitHub Channel */}
              <a
                href={profileConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl bg-[#0B0F16] border border-white/[0.08] hover:border-cyan-400/40 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 shrink-0">
                    <Github className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">GitHub</p>
                    <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-300 transition-colors truncate">
                      github.com/{profileConfig.githubUsername}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>

              {/* Active Unstop Channel */}
              <a
                href={profileConfig.unstopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl bg-[#0B0F16] border border-white/[0.08] hover:border-cyan-400/40 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 shrink-0">
                    <Trophy className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Unstop</p>
                    <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-300 transition-colors truncate">
                      unstop.com/u/shreykha10703
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative p-6 sm:p-8 rounded-2xl bg-[#0B0F16] border border-white/[0.08]"
          >
            <GlowingEffect proximity={64} inactiveZone={0.5} spread={30} borderWidth={1} />
            <div className="relative z-10">
            {submitted ? (
              <div className="py-8 text-center max-w-md mx-auto">
                <div className="w-12 h-12 rounded-xl bg-cyan-400/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300 mx-auto mb-4">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-100 mb-2">
                  Message Prepared & Validated
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  Thanks, <span className="text-slate-200 font-medium">{form.name}</span>.{' '}
                  {hasConfiguredEmail
                    ? 'Your inquiry is ready to send via your email client.'
                    : 'This portfolio currently uses an email placeholder—once a live email or form endpoint is configured, submissions will route directly.'}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  {hasConfiguredEmail && (
                    <a
                      href={`mailto:${profileConfig.email}?subject=${encodeURIComponent(
                        form.subject
                      )}&body=${encodeURIComponent(
                        `From: ${form.name} (${form.email})\n\n${form.message}`
                      )}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#06080C] bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] rounded-lg transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 bg-[#06080C] border rounded-lg transition-colors focus:outline-none ${
                        errors.name
                          ? 'border-rose-400/70 focus:border-rose-400'
                          : 'border-white/[0.1] focus:border-cyan-400'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 bg-[#06080C] border rounded-lg transition-colors focus:outline-none ${
                        errors.email
                          ? 'border-rose-400/70 focus:border-rose-400'
                          : 'border-white/[0.1] focus:border-cyan-400'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, subject: e.target.value }));
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                    placeholder="Project collaboration, hackathon team, or inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    className={`w-full px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 bg-[#06080C] border rounded-lg transition-colors focus:outline-none ${
                      errors.subject
                        ? 'border-rose-400/70 focus:border-rose-400'
                        : 'border-white/[0.1] focus:border-cyan-400'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share details about what you'd like to build or discuss..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 bg-[#06080C] border rounded-lg transition-colors resize-y focus:outline-none ${
                      errors.message
                        ? 'border-rose-400/70 focus:border-rose-400'
                        : 'border-white/[0.1] focus:border-cyan-400'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-slate-500">
                    All fields validated before submission
                  </span>
                  <Magnetic intensity={0.2}>
                    <ShimmerButton
                      type="submit"
                      disabled={submitting}
                      shimmerColor="#22D3EE"
                      background="linear-gradient(135deg, #0D1926 0%, #070C14 100%)"
                      borderRadius="0.5rem"
                      className="px-5 py-2.5 text-sm text-cyan-100 disabled:opacity-60"
                    >
                      <Send className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                      <span>{submitting ? 'Validating...' : 'Send Message'}</span>
                    </ShimmerButton>
                  </Magnetic>
                </div>
              </form>
            )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
