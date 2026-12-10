import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Copy, Send, Check, MapPin } from 'lucide-react';

export default function ConnectSection({ profile, onNotify }) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      onNotify('Email copied to clipboard!');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onNotify(`Email: ${profile.email}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `From: ${form.name} (${form.email})\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onNotify('Opening email draft...');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="connect" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl glass-surface p-7 sm:p-10 lg:p-12 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-28 w-80 h-80 rounded-full bg-[#3D839E]/25 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#5693AF] mb-3">
                  // Connect
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#F1F5F9] mb-4">
                  Let&apos;s turn data into clear decisions.
                </h2>
                <p className="text-sm sm:text-base text-[#94A7B5] leading-relaxed mb-6 max-w-lg">
                  {profile.summary}
                </p>

                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#C5BCA2] mb-6">
                  <MapPin className="w-4 h-4 text-[#8B9A6F]" />
                  <span>{profile.location}</span>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="w-full sm:w-auto min-w-[290px] flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl bg-[#080F16]/80 border border-white/15 hover:border-[#5693AF]/60 transition-colors text-left"
                >
                  <span className="text-sm font-mono text-[#F1F5F9]">
                    {profile.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5693AF]">
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied' : 'Copy'}
                  </span>
                </button>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium glass-surface hover:border-[#5693AF]/60 hover:text-[#5693AF] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    GitHub (AvinashSavana07)
                  </a>
                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium glass-surface hover:border-[#5693AF]/60 hover:text-[#5693AF] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                  <a
                    href={profile.socials.email}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium glass-surface hover:border-[#5693AF]/60 hover:text-[#5693AF] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </a>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-[#94A7B5] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Recruiter / Hiring Manager"
                  className="w-full px-4 py-3 rounded-2xl bg-[#080F16]/85 border border-white/10 text-sm text-[#F1F5F9] placeholder-[#94A7B5]/50 focus:outline-none focus:border-[#5693AF]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-[#94A7B5] mb-1.5"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full px-4 py-3 rounded-2xl bg-[#080F16]/85 border border-white/10 text-sm text-[#F1F5F9] placeholder-[#94A7B5]/50 focus:outline-none focus:border-[#5693AF]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#94A7B5] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Hi Avinash, I'd love to discuss an entry-level Data Analyst role..."
                  className="w-full px-4 py-3 rounded-2xl bg-[#080F16]/85 border border-white/10 text-sm text-[#F1F5F9] placeholder-[#94A7B5]/50 focus:outline-none focus:border-[#5693AF] resize-y"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                type="submit"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#5693AF] hover:bg-[#437E99] text-[#080F16] font-extrabold text-sm pixar-pill-3d transition-colors"
              >
                <Send className="w-4 h-4" />
                Send Message
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
