import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { socials } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const emailAddress = 'ishikapatel768@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${emailAddress}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's"
          italicWord="Connect"
          subtitle="Have an interesting project or opportunity? Let's connect and build something innovative together."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Social & Direct Contact Cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {socials.map((item, idx) => {
              const Icon =
                item.id === 'linkedin'
                  ? Linkedin
                  : item.id === 'github'
                    ? Github
                    : Mail;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="editorial-card-hover flex items-center justify-between gap-4 p-5"
                >
                  <a
                    href={item.url}
                    target={item.id !== 'email' ? '_blank' : undefined}
                    rel={item.id !== 'email' ? 'noreferrer noopener' : undefined}
                    className="flex min-w-0 flex-1 items-center gap-4"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-berry-100 to-orchid-100 text-berry-700">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-display text-base font-bold text-plum-950">
                          {item.name}
                        </h3>
                        <ArrowUpRight className="h-3.5 w-3.5 text-berry-600" />
                      </div>
                      <p className="truncate font-mono text-xs font-medium text-berry-700">
                        {item.handle}
                      </p>
                      <p className="mt-0.5 text-xs text-plum-600">{item.description}</p>
                    </div>
                  </a>

                  {item.id === 'email' && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-berry-200 bg-porcelain-100 px-3 py-1.5 text-xs font-semibold text-plum-800 transition-colors hover:bg-berry-100 hover:text-berry-800"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Right: Send a Note Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="editorial-card-hover p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-2xl font-bold text-plum-950">
              Send a Quick Note
            </h3>
            <p className="mt-1 text-sm text-plum-700">
              Have an internship opportunity or project idea? Drop a message below.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-plum-800"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full rounded-2xl border border-berry-200 bg-porcelain-50 px-4 py-3 text-sm text-plum-950 outline-none transition-colors focus:border-berry-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-plum-800"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-berry-200 bg-porcelain-50 px-4 py-3 text-sm text-plum-950 outline-none transition-colors focus:border-berry-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-plum-800"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="w-full resize-none rounded-2xl border border-berry-200 bg-porcelain-50 px-4 py-3 text-sm text-plum-950 outline-none transition-colors focus:border-berry-500 focus:bg-white"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-berry-700 via-orchid-600 to-berry-600 px-6 py-3 text-sm font-semibold text-white shadow-glow-rose transition-transform hover:scale-[1.02]"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>

                {sent && (
                  <span className="text-xs font-semibold text-emerald-700">
                    Opening your email client to send message!
                  </span>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
