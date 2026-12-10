import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, User } from 'lucide-react';
import { TechBadgeIcon } from './TechIcons';

function PixarGlassCrystal({ className = '', idSuffix = 'tr' }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id={`pixarBody-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7DC4E0" stopOpacity="0.62" />
          <stop offset="48%" stopColor="#3D839E" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#080F16" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id={`pixarFacet-${idSuffix}`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
          <stop offset="55%" stopColor="#5693AF" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#3D839E" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id={`pixarRim-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F1F5F9" stopOpacity="0.82" />
          <stop offset="55%" stopColor="#5693AF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#3D839E" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      {/* Rounded glossy 3D faceted glass arrow crystal */}
      <path
        d="M44 74 Q36 77 44 69 L190 25 Q201 22 198 33 L152 178 Q147 188 140 177 L116 121 L60 177 Q54 183 48 177 L38 167 Q32 161 38 155 L94 99 Z"
        fill={`url(#pixarBody-${idSuffix})`}
        stroke={`url(#pixarRim-${idSuffix})`}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M62 78 L184 39 L120 103 Z"
        fill={`url(#pixarFacet-${idSuffix})`}
      />
      <ellipse cx="145" cy="54" rx="18" ry="5" transform="rotate(-18 145 54)" fill="#FFFFFF" fillOpacity="0.32" />
    </svg>
  );
}

function SarahPixarAvatar() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="w-11 h-11 rounded-full shrink-0 border-2 border-[#5693AF]/50 shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sarahPixarBg" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#5693AF" />
          <stop offset="100%" stopColor="#162836" />
        </radialGradient>
        <radialGradient id="sarahFace" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FADBC3" />
          <stop offset="100%" stopColor="#E5AE87" />
        </radialGradient>
      </defs>
      <rect width="48" height="48" rx="24" fill="url(#sarahPixarBg)" />
      <path d="M11 22c0-8 5.5-13.5 13-13.5S37 14 37 22v8.5c-2.2 2.5-5 3.5-13 3.5s-10.8-1-13-3.5V22Z" fill="#291D23" />
      <circle cx="24" cy="22" r="7.8" fill="url(#sarahFace)" />
      <circle cx="21.3" cy="21.5" r="1.2" fill="#2A1F24" />
      <circle cx="26.7" cy="21.5" r="1.2" fill="#2A1F24" />
      <path d="M21.8 25c1.3 1.2 3.1 1.2 4.4 0" stroke="#A65E4E" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <path d="M16 19.5c2.2-4.2 13.8-4.2 16 0-.9-5.8-4.4-8.5-8-8.5s-7.1 2.7-8 8.5Z" fill="#291D23" />
      <path d="M9.5 46c1.8-8.2 7.4-12 14.5-12s12.7 3.8 14.5 12H9.5Z" fill="#5693AF" />
    </svg>
  );
}

export default function Hero({
  profile,
  testimonial,
  orbitalTechStack,
}) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 lg:pt-32 lg:pb-16 px-4 sm:px-6 lg:px-8 flex items-center overflow-hidden"
    >
      {/* Translucent Pixar 3D Faceted Glass Corner Crystals */}
      <PixarGlassCrystal
        idSuffix="tr"
        className="hidden sm:block absolute -top-6 -right-10 w-60 h-60 lg:w-68 lg:h-68 opacity-90 rotate-6 drop-shadow-[0_18px_36px_rgba(61,131,158,0.28)]"
      />
      <PixarGlassCrystal
        idSuffix="bl"
        className="hidden sm:block absolute -bottom-12 -left-12 w-56 h-56 lg:w-64 lg:h-64 opacity-80 -rotate-12 drop-shadow-[0_18px_36px_rgba(61,131,158,0.22)]"
      />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <p className="text-base sm:text-lg font-semibold text-[#94A7B5] mb-2">
              Hey I am{' '}
              <span className="text-[#5693AF] drop-shadow-[0_0_16px_rgba(86,147,175,0.55)] font-bold">
                {profile.firstName}
              </span>
            </p>

            <h1 className="font-display text-5xl sm:text-6xl xl:text-[4.85rem] font-black tracking-tight text-[#F1F5F9] leading-[1.02] mb-5">
              {profile.role}
            </h1>

            <p className="text-base sm:text-lg text-[#94A7B5] leading-relaxed max-w-xl mb-8">
              {profile.subtitle}
            </p>

            {/* CTA Buttons with Playful Pixar Spring Bounce */}
            <div className="flex items-center gap-4">
              <motion.a
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                href="#connect"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#5693AF] hover:bg-[#437E99] text-[#080F16] font-extrabold text-sm tracking-wide pixar-pill-3d transition-colors"
              >
                Hire Me
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                href={`mailto:${profile.email}`}
                aria-label="Email Avinash"
                title={`Email ${profile.email}`}
                className="w-12 h-12 rounded-full glass-surface flex items-center justify-center text-[#F1F5F9] hover:border-[#5693AF]/65 hover:text-[#5693AF] transition-colors"
              >
                <Mail className="w-5 h-5" />
              </motion.a>
            </div>

            <div className="h-px w-full bg-white/10 my-8" />

            {/* Bottom-Left Pixar Glassmorphic Testimonial Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl glass-surface glass-surface-hover p-5 sm:p-6 max-w-md relative"
            >
              {/* Subtle 3D Quotation Marks */}
              <div
                aria-hidden="true"
                className="relative inline-block font-display text-5xl font-black leading-none mb-2 select-none"
              >
                <span className="text-[#5693AF]/35 absolute -left-0.5 top-0.5 blur-[1px]">
                  &ldquo;
                </span>
                <span className="relative bg-gradient-to-b from-[#F1F5F9] to-[#94A7B5] bg-clip-text text-transparent">
                  &ldquo;
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#F1F5F9]/90 leading-relaxed mb-5">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3.5">
                <SarahPixarAvatar />
                <div>
                  <div className="font-display text-sm font-extrabold text-[#F1F5F9] leading-tight">
                    {testimonial.author}
                  </div>
                  <div className="text-xs text-[#94A7B5]">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: PIXAR CHARACTER + 3 ORBITAL RINGS + 7 FLOATING 3D DATA ICONS */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative flex items-end justify-center lg:justify-end min-h-[450px] sm:min-h-[530px] lg:min-h-[580px]"
          >
            {/* Volumetric Teal & Steel-Blue Radial Glow */}
            <div
              aria-hidden="true"
              className="absolute inset-0 hero-ambient-glow pointer-events-none"
            />

            <div className="relative w-full max-w-[540px] h-[460px] sm:h-[550px] flex items-end justify-center">
              {/* 3 Soft Glowing Concentric Orbital Rings */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div className="w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] rounded-full border border-[#5693AF]/20 shadow-[0_0_24px_rgba(61,131,158,0.12)]" />
                <div className="absolute w-[355px] h-[355px] sm:w-[405px] sm:h-[405px] rounded-full border border-[#5693AF]/20 shadow-[0_0_24px_rgba(61,131,158,0.1)]" />
                <div className="absolute w-[445px] h-[445px] sm:w-[515px] sm:h-[515px] rounded-full border border-[#5693AF]/15 shadow-[0_0_24px_rgba(61,131,158,0.08)]" />
              </div>

              {/* 7 Chunky 3D Floating Data Icons */}
              {orbitalTechStack.map((tech) => (
                <motion.div
                  key={tech.id}
                  initial={{ opacity: 0, scale: 0.78 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -10, 0],
                    rotate: [tech.rotate, tech.rotate + 3.5, tech.rotate],
                  }}
                  transition={{
                    opacity: { duration: 0.45, delay: tech.delay * 0.14 },
                    scale: { duration: 0.45, delay: tech.delay * 0.14 },
                    y: {
                      duration: 3.8,
                      repeat: Infinity,
                      repeatType: 'mirror',
                      ease: 'easeInOut',
                      delay: tech.delay,
                    },
                    rotate: {
                      duration: 4.8,
                      repeat: Infinity,
                      repeatType: 'mirror',
                      ease: 'easeInOut',
                      delay: tech.delay,
                    },
                  }}
                  whileHover={{ scale: 1.15 }}
                  title={tech.name}
                  className={`group absolute z-20 ${tech.posClass} w-12 h-12 sm:w-14 sm:h-14 p-2.5 rounded-2xl glass-surface border border-white/15 flex items-center justify-center hover:border-[#5693AF]/65 transition-colors cursor-default`}
                >
                  <TechBadgeIcon id={tech.id} className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]" />
                  <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-7 px-2.5 py-0.5 rounded-full bg-[#080F16]/95 border border-[#5693AF]/45 text-[10px] font-mono text-[#F1F5F9] whitespace-nowrap">
                    {tech.name}
                  </span>
                </motion.div>
              ))}

              {/* Subtle Playful "Hi!" Greeting Pill Floating Above Raised Hand */}
              <motion.div
                initial={{ opacity: 0, scale: 0.75, y: 8 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -6, 0],
                  rotate: [0, -10, 10, -10, 10, 0],
                }}
                transition={{
                  opacity: { duration: 0.45, delay: 0.3 },
                  scale: { duration: 0.45, delay: 0.3 },
                  y: { duration: 3.4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' },
                  rotate: { duration: 1.8, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' },
                }}
                style={{ originX: 0.5, originY: 0.85 }}
                className="absolute z-30 top-[23%] left-[19%] sm:left-[22%] px-3 py-1.5 rounded-full glass-surface border-[#5693AF]/45 shadow-xl"
              >
                <span className="font-display text-xs font-extrabold text-[#F1F5F9]">
                  Hi!
                </span>
              </motion.div>

              {/* Pixar 3D Waving Character Portrait */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{
                  opacity: 1,
                  y: [0, -5, 0],
                  rotate: [0, -1.6, 1.6, -1.2, 1.2, 0],
                }}
                transition={{
                  opacity: { duration: 0.6 },
                  y: { duration: 4.8, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' },
                  rotate: { duration: 2.4, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' },
                }}
                style={{ originX: 0.5, originY: 0.9 }}
                className="relative z-10 w-[310px] sm:w-[375px] lg:w-[420px] flex items-end justify-center lg:ml-4"
              >
                {!avatarFailed ? (
                  <img
                    src={profile.avatarPath}
                    alt={`${profile.firstName} — Pixar 3D Data Analyst`}
                    onError={() => setAvatarFailed(true)}
                    className="w-full h-auto max-h-[480px] object-contain object-bottom select-none drop-shadow-[0_24px_48px_rgba(8,15,22,0.9)]"
                    style={{
                      maskImage:
                        'linear-gradient(to top, transparent 0%, black 14%, black 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to top, transparent 0%, black 14%, black 100%)',
                    }}
                  />
                ) : (
                  <div className="w-64 h-80 rounded-3xl glass-surface flex flex-col items-center justify-center gap-3 p-6 text-center">
                    <div className="w-20 h-20 rounded-full bg-[#3D839E]/25 border border-[#5693AF]/40 flex items-center justify-center text-[#5693AF]">
                      <User className="w-10 h-10" />
                    </div>
                    <div className="text-sm font-semibold text-[#F1F5F9]">
                      Pixar 3D Avatar
                    </div>
                    <div className="text-xs font-mono text-[#94A7B5]">
                      public/avatar.png
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
