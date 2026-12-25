'use client';

import { SITE_CONFIG } from '@/data/portfolio';
import { Check, Copy, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { SectionHeading } from './SectionHeading';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1500);
  };

  const handleMailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry${senderName ? ` from ${senderName}` : ''}`
    );
    const body = encodeURIComponent(
      `${message || 'Hi Upanta,'}\n\n${senderName ? `Best,\n${senderName}` : ''}${
        senderEmail ? `\n(${senderEmail})` : ''
      }`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const cards = [
    {
      id: 'email',
      label: 'Email',
      value: SITE_CONFIG.email,
      note: 'Best for research & engineering inquiries',
      href: `mailto:${SITE_CONFIG.email}`,
      actionLabel: 'Send Email',
      icon: <Mail className="h-4 w-4" />,
    },
    {
      id: 'phone',
      label: 'Phone',
      value: SITE_CONFIG.phone,
      note: 'Phone calls only',
      href: SITE_CONFIG.phoneHref,
      actionLabel: 'Call',
      icon: <Phone className="h-4 w-4" />,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: SITE_CONFIG.whatsapp,
      note: 'Phone & WhatsApp messages',
      href: SITE_CONFIG.whatsappHref,
      actionLabel: 'Chat on WhatsApp',
      icon: <MessageCircle className="h-4 w-4" />,
      external: true,
    },
  ];

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className="scroll-mt-28"
    >
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something thoughtful"
        description="Reach out directly by email, phone, or WhatsApp — always happy to chat about ML, robotics, embedded systems, or full-stack roles."
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="surface-card flex items-center justify-between gap-3 rounded-2xl p-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] text-zinc-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-200">
                  {card.icon}
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-medium text-zinc-500 uppercase dark:text-zinc-400">
                    {card.label} · {card.note}
                  </p>
                  <p className="truncate text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    {card.value}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleCopy(card.id, card.value)}
                  aria-label={`Copy ${card.label}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 text-zinc-600 transition hover:bg-black/5 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  {copiedField === card.id ? (
                    <Check className="h-3.5 w-3.5 text-teal-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
                <a
                  href={card.href}
                  target={card.external ? '_blank' : undefined}
                  rel={card.external ? 'noreferrer' : undefined}
                  className="rounded-lg bg-zinc-900 px-2.5 py-1.5 text-[11px] font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
                >
                  {card.actionLabel}
                </a>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleMailSubmit}
          className="surface-card flex flex-col justify-between gap-3 rounded-2xl p-5 lg:col-span-6"
        >
          <div className="space-y-3">
            <p className="font-mono text-[11px] font-medium text-zinc-500 uppercase dark:text-zinc-400">
              Quick Note (Opens Email Client)
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-black/10 bg-zinc-50/70 px-3 py-2 text-xs outline-none transition focus:border-teal-600 dark:border-white/10 dark:bg-zinc-900/60 dark:focus:border-emerald-400"
              />
              <input
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="Your email"
                className="w-full rounded-xl border border-black/10 bg-zinc-50/70 px-3 py-2 text-xs outline-none transition focus:border-teal-600 dark:border-white/10 dark:bg-zinc-900/60 dark:focus:border-emerald-400"
              />
            </div>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a quick message about a project, research idea, or role..."
              className="w-full resize-none rounded-xl border border-black/10 bg-zinc-50/70 px-3 py-2 text-xs outline-none transition focus:border-teal-600 dark:border-white/10 dark:bg-zinc-900/60 dark:focus:border-emerald-400"
            />
          </div>

          <button
            type="submit"
            className="btn-inner-shadow inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <Send className="h-3.5 w-3.5" />
            Draft Email to {SITE_CONFIG.shortName}
          </button>
        </form>
      </div>
    </motion.section>
  );
}
