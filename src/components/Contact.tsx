import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { MagneticButton, RevealOnScroll, TiltCard, useToast } from './motion';
import { trackEvent } from '../lib/analytics';

export const Contact: React.FC = () => {
  const { profile } = portfolioData;
  const { pushToast } = useToast();

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: '', // Honeypot anti-spam field
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'unconfigured'>('idle');
  const [error, setError] = useState('');

  const handleCopyEmail = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedEmail(true);
      trackEvent('email_click', { location: 'contact_copy' });
      pushToast({
        variant: 'success',
        title: 'Email copied',
        description: value,
      });
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      pushToast({
        variant: 'error',
        title: 'Copy failed',
        description: 'Please copy manually from the contact card.',
      });
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Silently ignore bot submissions when honeypot is filled
    if (formState.botcheck.trim()) {
      return;
    }

    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (formState.message.trim().length < 10) {
      setError('Please enter a message of at least 10 characters.');
      return;
    }

    // Never simulate a fake success if no delivery endpoint is configured
    const web3formsKey = profile.web3formsAccessKey.trim();
    const isWeb3Forms = Boolean(web3formsKey);
    const endpoint = isWeb3Forms
      ? profile.contactEndpoint || 'https://api.web3forms.com/submit'
      : profile.contactEndpoint;

    if (!endpoint) {
      setStatus('unconfigured');
      pushToast({
        variant: 'info',
        title: 'Direct Email Fallback Ready',
        description: 'Use the email client button or copy address to send directly.',
      });
      return;
    }

    setStatus('submitting');
    try {
      const payload = isWeb3Forms
        ? {
            access_key: web3formsKey,
            name: formState.name.trim(),
            email: formState.email.trim(),
            replyto: formState.email.trim(),
            from_name: 'Portfolio Contact Form',
            subject:
              formState.subject.trim() ||
              `Portfolio Inquiry from ${formState.name.trim()}`,
            message: formState.message.trim(),
            botcheck: Boolean(formState.botcheck.trim()),
          }
        : {
            name: formState.name.trim(),
            email: formState.email.trim(),
            subject: formState.subject.trim() || 'Portfolio Contact Inquiry',
            message: formState.message.trim(),
          };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || (isWeb3Forms && result?.success !== true)) {
        throw new Error(
          result?.message || `Delivery service returned status ${response.status}`
        );
      }

      setStatus('sent');
      trackEvent('contact_submit', { method: isWeb3Forms ? 'web3forms' : 'form' });
      setFormState({ name: '', email: '', subject: '', message: '', botcheck: '' });
      pushToast({
        variant: 'success',
        title: 'Message Delivered',
        description: 'Your message was sent directly to my inbox.',
      });
    } catch (err) {
      setStatus('idle');
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach the message delivery service.';
      setError(`${msg} You can also email ${profile.email} directly.`);
      pushToast({
        variant: 'error',
        title: 'Delivery Failed',
        description: `Please try again or email ${profile.email}.`,
      });
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll className="mb-12 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#765BFF] uppercase dark:text-[#24D6B1]">
            <span className="h-px w-6 bg-[#765BFF] dark:bg-[#24D6B1]" />
            Get In Touch
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F5F7FF]">
            Let&apos;s build something remarkable together.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-[#A3ADC2]">
            Whether you&apos;re hiring for a Full Stack Developer role, building an AI-powered SaaS product, or modernizing an existing platform—reach out directly.
          </p>
        </RevealOnScroll>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <RevealOnScroll className="flex min-w-0 flex-col gap-5 lg:col-span-5">
            <TiltCard className="flex h-full flex-col justify-between p-5 sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#765BFF]/25 bg-[#765BFF]/10 px-3 py-1 font-mono text-xs text-[#765BFF] dark:text-[#24D6B1]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Direct Contact
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-slate-950 dark:text-[#F5F7FF]">
                  Email &amp; Social Profiles
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-[#A3ADC2]">
                  Copy my email in one click, connect on LinkedIn or GitHub, or compose a message on the right.
                </p>

                <button
                  type="button"
                  onClick={() => handleCopyEmail(profile.email)}
                  className="mt-5 flex w-full min-w-0 items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-left transition hover:border-[#765BFF] sm:px-4 sm:py-3.5 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-[#24D6B1]/60"
                >
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#765BFF] dark:text-[#24D6B1]" />
                    <span className="truncate font-mono text-xs font-medium text-slate-800 sm:text-sm dark:text-[#F5F7FF]">
                      {profile.email}
                    </span>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700 shadow-sm dark:bg-white/10 dark:text-[#F5F7FF]">
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#24D6B1]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </span>
                </button>
              </div>

              <div className="mt-8 border-t border-slate-200/80 pt-6 dark:border-white/10">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-[#A3ADC2]">
                  <MapPin className="h-3.5 w-3.5 text-[#765BFF] dark:text-[#24D6B1]" />
                  <span>{profile.location}</span>
                </div>

                {(profile.socials.github || profile.socials.linkedin) && (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {profile.socials.github && (
                      <MagneticButton
                        href={profile.socials.github}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => trackEvent('github_profile_click', { location: 'contact' })}
                        ariaLabel="GitHub"
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-[#765BFF] dark:border-white/10 dark:bg-white/5 dark:text-[#F5F7FF]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </MagneticButton>
                    )}
                    {profile.socials.linkedin && (
                      <MagneticButton
                        href={profile.socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => trackEvent('linkedin_profile_click', { location: 'contact' })}
                        ariaLabel="LinkedIn"
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-[#765BFF] dark:border-white/10 dark:bg-white/5 dark:text-[#F5F7FF]"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                        LinkedIn
                      </MagneticButton>
                    )}
                  </div>
                )}
              </div>
            </TiltCard>
          </RevealOnScroll>

          {/* Right Form Card */}
          <RevealOnScroll delay={0.1} className="min-w-0 lg:col-span-7">
            <TiltCard tilt={false} className="p-5 sm:p-8">
              <AnimatePresence mode="wait">
                {status === 'sent' ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[340px] flex-col items-center justify-center text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#24D6B1]/15 text-[#24D6B1]">
                      <Check className="h-8 w-8" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-slate-950 dark:text-[#F5F7FF]">
                      Message Delivered
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-[#A3ADC2]">
                      Thank you for reaching out. Your inquiry has been accepted and I will respond shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-6 rounded-xl border border-slate-300 px-5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#765BFF] dark:border-white/15 dark:text-[#F5F7FF]"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    {/* Honeypot spam protection (hidden from human users) */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="contact-botcheck">Leave blank</label>
                      <input
                        id="contact-botcheck"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formState.botcheck}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, botcheck: e.target.value }))
                        }
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block font-mono text-xs text-slate-600 dark:text-[#A3ADC2]"
                        >
                          YOUR NAME *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, name: e.target.value }))
                          }
                          placeholder="Your full name"
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#765BFF] focus:ring-2 focus:ring-[#765BFF]/20 dark:border-white/10 dark:bg-[#090D18]/80 dark:text-[#F5F7FF]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block font-mono text-xs text-slate-600 dark:text-[#A3ADC2]"
                        >
                          EMAIL ADDRESS *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, email: e.target.value }))
                          }
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#765BFF] focus:ring-2 focus:ring-[#765BFF]/20 dark:border-white/10 dark:bg-[#090D18]/80 dark:text-[#F5F7FF]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-1.5 block font-mono text-xs text-slate-600 dark:text-[#A3ADC2]"
                      >
                        SUBJECT
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={formState.subject}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, subject: e.target.value }))
                        }
                        placeholder="Role opportunity, SaaS MVP, or collaboration"
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#765BFF] focus:ring-2 focus:ring-[#765BFF]/20 dark:border-white/10 dark:bg-[#090D18]/80 dark:text-[#F5F7FF]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block font-mono text-xs text-slate-600 dark:text-[#A3ADC2]"
                      >
                        MESSAGE *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, message: e.target.value }))
                        }
                        placeholder="Share details about your role, project scope, or timeline..."
                        className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#765BFF] focus:ring-2 focus:ring-[#765BFF]/20 dark:border-white/10 dark:bg-[#090D18]/80 dark:text-[#F5F7FF]"
                      />
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-600 dark:text-rose-300"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    {status === 'unconfigured' && (
                      <div
                        role="status"
                        className="flex flex-col gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-800 dark:text-amber-200"
                      >
                        <div className="flex items-start gap-2">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>
                            Direct web form submission requires configuring{' '}
                            <code className="font-mono font-semibold">VITE_WEB3FORMS_ACCESS_KEY</code>{' '}
                            (or{' '}
                            <code className="font-mono font-semibold">VITE_CONTACT_ENDPOINT</code>
                            ). Your message was not submitted automatically—click below to open it in your email app with all details pre-filled.
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <a
                            href={buildMailtoHref()}
                            onClick={() => trackEvent('contact_submit', { method: 'mailto' })}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#765BFF] px-3.5 py-2 font-semibold text-white transition hover:bg-[#6446ff]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Send via Email App
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopyEmail(profile.email)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 px-3.5 py-2 font-semibold"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            Copy {profile.email}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <span className="font-mono text-[11px] text-slate-500 dark:text-[#A3ADC2]">
                        {profile.web3formsAccessKey.trim() || profile.contactEndpoint.trim()
                          ? 'Protected submission endpoint active'
                          : `Direct email: ${profile.email}`}
                      </span>
                      <MagneticButton
                        type="submit"
                        disabled={status === 'submitting'}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#765BFF] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#765BFF]/25 transition hover:bg-[#6446ff] disabled:opacity-60"
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </TiltCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};
