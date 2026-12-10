import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, User } from 'lucide-react';
import { TechBadgeIcon } from './TechIcons';

function FacetedGlassShard({ className = '', idSuffix = 'tr' }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id={`glassBody-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5895B0" stopOpacity="0.52" />
          <stop offset="50%" stopColor="#3B6B82" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#091016" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id={`glassFacet-${idSuffix}`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#F1F5F9" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#5895B0" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#3B6B82" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id={`glassRim-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F1F5F9" stopOpacity="0.7" />
          <stop offset="55%" stopColor="#5895B0" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#3B6B82" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {/* Outer beveled arrow body */}
      <path
        d="M42 74 L196 26 L148 180 L118 118 L58 178 L38 158 L98 98 Z"
        fill={`url(#glassBody-${idSuffix})`}
        stroke={`url(#glassRim-${idSuffix})`}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Inner faceted reflection plane */}
      <path
        d="M62 78 L182 40 L118 104 Z"
        fill={`url(#glassFacet-${idSuffix})`}
      />
    </svg>
  );
}

function SarahAvatarBadge() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="w-10 h-10 rounded-full shrink-0 border border-[#5895B0]/40 bg-[#13212D]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sarahBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B6B82" />
          <stop offset="100%" stopColor="#162836" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="24" fill="url(#sarahBg)" />
      <path d="M12 22c0-7.5 5.2-13 12-13s12 5.5 12 13v8c-2 2.5-4.5 3.5-12 3.5S14 32.5 12 30v-8Z" fill="#2A1F24" />
      <circle cx="24" cy="22" r="7.5" fill="#F0C7A8" />
      <path d="M16.5 19.5c2-4 13-4 15 0-.8-5.5-4.2-8.2-7.5-8.2s-6.7 2.7-7.5 8.2Z" fill="#2A1F24" />
      <path d="M10 46c1.5-8 7.2-12 14-12s12.5 4 14 12H10Z" fill="#5895B0" />
    </svg>
  );
}

export default function Hero({ profile, testimonial, orbitalTechStack }) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 lg:pt-32 lg:pb-16 px-4 sm:px-6 lg:px-8 flex items-center overflow-hidden"
    >
      {/* Translucent Glossy 3D Faceted Glass Corner Accents */}
      <FacetedGlassShard
        idSuffix="tr"
        className="hidden sm:block absolute -top-6 -right-10 w-56 h-56 lg:w-64 lg:h-64 opacity-85 rotate-6"
      />
      <FacetedGlassShard
        idSuffix="bl"
        className="hidden sm:block absolute -bottom-10 -left-12 w-52 h-52 lg:w-60 lg:h-60 opacity-75 -rotate-12"
      />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6 flex flex-col"
          >
            <p className="text-base sm:text-lg font-medium text-[#94A7B5] mb-2">
              Hey I am{' '}
              <span className="text-[#5895B0] font-semibold">
                {profile.firstName}
              </span>
            </p>

            <h1 className="text-5xl sm:text-6xl xl:text-[4.65rem] font-extrabold tracking-tight text-[#F1F5F9] leading-[1.02] mb-5">
              {profile.role}
            </h1>

            <p className="text-base sm:text-lg text-[#94A7B5] leading-relaxed max-w-xl mb-8">
              {profile.subtitle}
            </p>

            {/* CTA Row */}
            <div className="flex items-center gap-4">
              <a
                href="#connect"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#5895B0] hover:bg-[#407D96] text-[#091016] font-bold text-sm tracking-wide transition-all duration-200 shadow-[0_0_28px_rgba(88,149,176,0.3)] hover:shadow-[0_0_38px_rgba(88,149,176,0.48)] hover:-translate-y-0.5"
              >
                Hire Me
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label="Email Avinash"
                title={`Email ${profile.email}`}
                className="w-12 h-12 rounded-full glass-surface flex items-center justify-center text-[#F1F5F9] hover:border-[#5895B0]/60 hover:text-[#5895B0] transition-all duration-200 hover:-translate-y-0.5"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            {/* Subtle Horizontal Divider */}
            <div className="h-px w-full bg-white/10 my-8" />

            {/* Bottom-Left Glassmorphic Testimonial Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-2xl glass-surface glass-surface-hover p-5 sm:p-6 max-w-md"
            >
              <div
                aria-hidden="true"
                className="text-4xl font-extrabold leading-none text-[#F1F5F9] mb-2 select-none font-serif"
              >
                &ldquo;
              </div>

              <p className="text-xs sm:text-sm text-[#F1F5F9]/90 leading-relaxed mb-5">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <SarahAvatarBadge />
                <div>
                  <div className="text-sm font-bold text-[#F1F5F9] leading-tight">
                    {testimonial.author}
                  </div>
                  <div className="text-xs text-[#94A7B5]">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: 3D AVATAR + 3 ORBITAL RINGS + 8 FLOATING TECH ICONS */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 relative flex items-end justify-center lg:justify-end min-h-[450px] sm:min-h-[520px] lg:min-h-[570px]"
          >
            {/* Ambient Radial Glow (#3B6B82 at 30% opacity fading into #091016) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 hero-ambient-glow pointer-events-none"
            />

            {/* Orbital Stage */}
            <div className="relative w-full max-w-[540px] h-[460px] sm:h-[540px] flex items-end justify-center">
              {/* 3 Thin Concentric Orbital Rings */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div className="w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] rounded-full border border-[#5895B0]/[0.15]" />
                <div className="absolute w-[355px] h-[355px] sm:w-[405px] sm:h-[405px] rounded-full border border-[#5895B0]/[0.15]" />
                <div className="absolute w-[445px] h-[445px] sm:w-[515px] sm:h-[515px] rounded-full border border-[#5895B0]/[0.15]" />
              </div>

              {/* 8 Floating Glass-Badge Data Tech Icons */}
              {orbitalTechStack.map((tech) => (
                <motion.div
                  key={tech.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -8, 0],
                    rotate: [tech.rotate, tech.rotate + 3, tech.rotate],
                  }}
                  transition={{
                    opacity: { duration: 0.45, delay: tech.delay * 0.14 },
                    scale: { duration: 0.45, delay: tech.delay * 0.14 },
                    y: {
                      duration: 4.0,
                      repeat: Infinity,
                      repeatType: 'mirror',
                      ease: 'easeInOut',
                      delay: tech.delay,
                    },
                    rotate: {
                      duration: 5.0,
                      repeat: Infinity,
                      repeatType: 'mirror',
                      ease: 'easeInOut',
                      delay: tech.delay,
                    },
                  }}
                  title={tech.name}
                  className={`group absolute z-20 ${tech.posClass} w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-2xl glass-surface border border-white/15 shadow-xl shadow-black/50 flex items-center justify-center hover:border-[#5895B0]/60 transition-colors`}
                >
                  <TechBadgeIcon id={tech.id} className="w-6 h-6 sm:w-7 sm:h-7" />
                  <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-7 px-2 py-0.5 rounded-md bg-[#091016]/95 border border-[#5895B0]/40 text-[10px] font-mono text-[#F1F5F9] whitespace-nowrap">
                    {tech.name}
                  </span>
                </motion.div>
              ))}

              {/* 3D Avatar (public/avatar.png) Anchored Chest-Up Bottom-Right */}
              <div className="relative z-10 w-[290px] sm:w-[355px] lg:w-[390px] flex items-end justify-center lg:ml-6">
                {!avatarFailed ? (
                  <img
                    src={profile.avatarPath}
                    alt={`${profile.firstName} — 3D Data Analyst Avatar`}
                    onError={() => setAvatarFailed(true)}
                    className="w-full h-auto max-h-[470px] object-contain object-bottom select-none drop-shadow-[0_24px_48px_rgba(9,16,22,0.9)]"
                    style={{
                      maskImage:
                        'linear-gradient(to top, transparent 0%, black 14%, black 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to top, transparent 0%, black 14%, black 100%)',
                    }}
                  />
                ) : (
                  <div className="w-64 h-80 rounded-3xl glass-surface flex flex-col items-center justify-center gap-3 p-6 text-center">
                    <div className="w-20 h-20 rounded-full bg-[#3B6B82]/25 border border-[#5895B0]/40 flex items-center justify-center text-[#5895B0]">
                      <User className="w-10 h-10" />
                    </div>
                    <div className="text-sm font-semibold text-[#F1F5F9]">
                      3D Avatar Slot
                    </div>
                    <div className="text-xs font-mono text-[#94A7B5]">
                      Place your image at public/avatar.png
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
