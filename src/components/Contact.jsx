import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import { contactData, personalInfo } from '../data/portfolioData';

const ICON_MAP = {
  Github,
  Linkedin,
  Mail,
};

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [draftOpenedNotice, setDraftOpenedNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement('input');
      input.value = personalInfo.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please add a subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (draftOpenedNotice) {
      setDraftOpenedNotice(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const bodyLines = [
      `Hi Hardika,`,
      ``,
      formData.message.trim(),
      ``,
      `---`,
      `From: ${formData.name.trim()} (${formData.email.trim()})`,
    ];

    const mailtoUrl = `mailto:${encodeURIComponent(
      personalInfo.email
    )}?subject=${encodeURIComponent(formData.subject.trim())}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;

    window.location.href = mailtoUrl;
    setDraftOpenedNotice(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#080C14] relative overflow-hidden">
      {/* Soft Cyan Glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[560px] h-[340px] rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Heading, Details, Social Cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-8"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400 mb-2">
                08 / Let&apos;s Connect
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F8FAFC] tracking-tight leading-tight">
                {contactData.heading}
              </h2>
              <div className="mt-4 space-y-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                {contactData.supportingParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            {/* Availability & Direct Info */}
            <div className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 space-y-4">
              <div className="flex items-center gap-2.5 text-sm text-teal-300 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-400 shrink-0" />
                <span>{personalInfo.availabilityDetail}</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
                <div className="flex items-center gap-2.5 text-sm text-slate-200 min-w-0">
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  <a
                    href={personalInfo.social.email}
                    className="hover:text-cyan-300 transition-colors truncate font-mono text-xs sm:text-sm"
                  >
                    {personalInfo.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#141E2E] border border-slate-700 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{personalInfo.location}</span>
              </div>
            </div>

            {/* Social Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {contactData.cards.map((card) => {
                const Icon = ICON_MAP[card.icon] || Mail;
                return (
                  <a
                    key={card.id}
                    href={card.href}
                    target={card.external ? '_blank' : undefined}
                    rel={card.external ? 'noopener noreferrer' : undefined}
                    className="gradient-border-card rounded-xl p-4 flex flex-col justify-between gap-3 group hover:-translate-y-1 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                        <Icon className="w-4 h-4" />
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 transition-colors" />
                    </div>
                    <div>
                      <div className="font-display font-semibold text-sm text-[#F8FAFC]">
                        {card.title}
                      </div>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Mailto Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-[#0B1120] border border-slate-800 p-6 sm:p-8 space-y-5 shadow-2xl"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                  Send a Message
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-400">
                  Fill out the fields below to prepare an email draft directly to {personalInfo.email}.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl bg-[#141E2E] border border-slate-700/80 focus:border-cyan-400 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 outline-none transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl bg-[#141E2E] border border-slate-700/80 focus:border-cyan-400 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity, UI/UX project, or hello"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-xl bg-[#141E2E] border border-slate-700/80 focus:border-cyan-400 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 outline-none transition-colors"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-400" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full rounded-xl bg-[#141E2E] border border-slate-700/80 focus:border-cyan-400 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 outline-none transition-colors resize-y"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex items-start gap-2 text-xs text-slate-400 bg-[#141E2E]/60 border border-slate-800 rounded-lg p-3">
                <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  Clicking <strong>Send Message</strong> opens a pre-filled email draft in your default
                  email application.
                </span>
              </div>

              {draftOpenedNotice && (
                <div
                  role="status"
                  className="text-xs text-cyan-200 bg-cyan-500/10 border border-cyan-500/30 rounded-lg px-3.5 py-2.5"
                >
                  Email draft prepared in your mail application. If your mail app did not open,
                  you can email{' '}
                  <a href={personalInfo.social.email} className="underline font-mono">
                    {personalInfo.email}
                  </a>{' '}
                  directly.
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-400 text-[#080C14] hover:brightness-110 transition-all shadow-lg shadow-cyan-500/20"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
