import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  ArrowUpRight,
  BarChart3,
  Database,
  Code2,
  Activity,
  Github,
  Sparkles,
  User,
} from 'lucide-react';

const iconMap = {
  Python: Code2,
  SQL: Database,
  'Power BI': BarChart3,
  Streamlit: Activity,
  GitHub: Github,
};

const positionClasses = {
  'top-left': 'top-[14%] left-[4%] sm:left-[7%]',
  'top-right': 'top-[12%] right-[3%] sm:right-[6%]',
  'mid-left': 'top-[48%] -left-1 sm:left-[2%]',
  'mid-right': 'top-[46%] -right-1 sm:right-[2%]',
  'bottom-left': 'bottom-[15%] left-[5%] sm:left-[10%]',
};

function GlassShard({ className = '', idSuffix = 'tr' }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id={`shardGrad-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6BA4BF" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#4E829C" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0A0F14" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id={`shardRim-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F3F6F8" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#6BA4BF" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#4E829C" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <path
        d="M36 68 L178 24 L134 166 L108 112 L52 168 L34 150 L90 94 Z"
        fill={`url(#shardGrad-${idSuffix})`}
        stroke={`url(#shardRim-${idSuffix})`}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Hero({ profile, highlight, orbitalTechStack, onInspectProject }) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 lg:pt-32 lg:pb-20 px-4 sm:px-6 lg:px-8 flex items-center overflow-hidden"
    >
      {/* Subtle Translucent 3D Glossy Glass Corner Accents */}
      <GlassShard
        idSuffix="tr"
        className="hidden sm:block absolute -top-6 -right-10 w-56 h-56 lg:w-64 lg:h-64 opacity-80 blur-[0.3px] rotate-6"
      />
      <GlassShard
        idSuffix="bl"
        className="hidden sm:block absolute -bottom-10 -left-12 w-52 h-52 lg:w-60 lg:h-60 opacity-65 -rotate-12"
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
            <p className="text-base sm:text-lg font-medium text-[#9BB0BF] mb-2">
              Hey, I am{' '}
              <span className="text-[#6BA4BF] font-semibold">
                {profile.firstName}
              </span>
            </p>

            <h1 className="text-5xl sm:text-6xl xl:text-[4.5rem] font-extrabold tracking-tight text-[#F3F6F8] leading-[1.03] mb-5">
              {profile.role}
            </h1>

            <p className="text-base sm:text-lg text-[#9BB0BF] leading-relaxed max-w-xl mb-8">
              {profile.subtitle}
            </p>

            {/* CTA Row */}
            <div className="flex items-center gap-4">
              <a
                href="#connect"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#6BA4BF] hover:bg-[#538CA8] text-[#0A0F14] font-bold text-sm tracking-wide transition-all duration-200 shadow-[0_0_30px_rgba(107,164,191,0.28)] hover:shadow-[0_0_38px_rgba(107,164,191,0.45)] hover:-translate-y-0.5"
              >
                Hire Me
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label="Email Savana Avinash"
                title={`Email ${profile.email}`}
                className="w-12 h-12 rounded-full glass-surface flex items-center justify-center text-[#F3F6F8] hover:border-[#6BA4BF]/60 hover:text-[#6BA4BF] transition-all duration-200 hover:-translate-y-0.5"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            {/* Subtle Horizontal Divider */}
            <div className="h-px w-full bg-white/10 my-8" />

            {/* Bottom-Left Frosted Glass Highlight Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-2xl glass-surface glass-surface-hover p-5 sm:p-6 max-w-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-[#6BA4BF] mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#8B9474]" />
                    <span>{highlight.eyebrow}</span>
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-[#F3F6F8] mb-1.5">
                    {highlight.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#9BB0BF] leading-relaxed">
                    {highlight.description}
                  </p>
                </div>

                <a
                  href={highlight.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open NTPC Live Streamlit Dashboard"
                  className="shrink-0 w-10 h-10 rounded-xl bg-[#6BA4BF]/15 border border-[#6BA4BF]/30 flex items-center justify-center text-[#6BA4BF] hover:bg-[#6BA4BF] hover:text-[#0A0F14] transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs font-medium">
                <a
                  href={highlight.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#6BA4BF] hover:text-[#F3F6F8] transition-colors"
                >
                  Live Streamlit App <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onInspectProject}
                  className="text-[#C5BCA8] hover:text-[#F3F6F8] transition-colors"
                >
                  Inspect Architecture &amp; SQL →
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: 3D AVATAR + ORBITAL RINGS + FLOATING TECH STACK */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 relative flex items-end justify-center lg:justify-end min-h-[430px] sm:min-h-[510px] lg:min-h-[550px]"
          >
            {/* Ambient Radial Glow (#4E829C at 35% opacity) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 hero-ambient-glow pointer-events-none"
            />

            {/* Orbital Stage Container */}
            <div className="relative w-full max-w-[530px] h-[440px] sm:h-[520px] flex items-end justify-center">
              {/* 3 Concentric Orbital Rings */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div className="w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] rounded-full border border-[#6BA4BF]/[0.18]" />
                <div className="absolute w-[350px] h-[350px] sm:w-[400px] sm:h-[400px] rounded-full border border-[#6BA4BF]/[0.18]" />
                <div className="absolute w-[440px] h-[440px] sm:w-[500px] sm:h-[500px] rounded-full border border-[#6BA4BF]/[0.18]" />
              </div>

              {/* Floating Tilted Tech Stack Icons along Orbital Rings */}
              {orbitalTechStack.map((tech) => {
                const IconComp = iconMap[tech.name] || Code2;
                return (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: [0, -8, 0],
                      rotate: [tech.rotate, tech.rotate + 2.5, tech.rotate],
                    }}
                    transition={{
                      opacity: { duration: 0.5, delay: tech.delay * 0.2 },
                      scale: { duration: 0.5, delay: tech.delay * 0.2 },
                      y: {
                        duration: 4.2,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        ease: 'easeInOut',
                        delay: tech.delay,
                      },
                      rotate: {
                        duration: 5.2,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        ease: 'easeInOut',
                        delay: tech.delay,
                      },
                    }}
                    className={`absolute z-20 ${positionClasses[tech.position]} flex items-center gap-2 px-3 py-2 rounded-2xl glass-surface shadow-xl shadow-black/45 border border-white/15`}
                  >
                    <span className="w-7 h-7 rounded-xl bg-[#6BA4BF]/15 border border-[#6BA4BF]/30 flex items-center justify-center text-[#6BA4BF]">
                      <IconComp className="w-3.5 h-3.5" />
                    </span>
                    <div className="leading-tight">
                      <div className="text-[11px] font-bold text-[#F3F6F8]">
                        {tech.name}
                      </div>
                      <div className="text-[9px] font-mono text-[#9BB0BF]">
                        {tech.tag}
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {/* 3D Avatar Anchored Bottom-Right */}
              <div className="relative z-10 w-[290px] sm:w-[360px] lg:w-[400px] flex items-end justify-center lg:ml-6">
                {!avatarFailed ? (
                  <img
                    src={profile.avatarPath}
                    alt={`${profile.fullName} — 3D Data Analyst Avatar`}
                    onError={() => setAvatarFailed(true)}
                    className="w-full h-auto max-h-[470px] object-contain object-bottom select-none drop-shadow-[0_24px_48px_rgba(10,15,20,0.9)]"
                    style={{
                      maskImage:
                        'linear-gradient(to top, transparent 0%, black 14%, black 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to top, transparent 0%, black 14%, black 100%)',
                    }}
                  />
                ) : (
                  <div className="w-64 h-80 rounded-3xl glass-surface flex flex-col items-center justify-center gap-3 p-6 text-center">
                    <div className="w-20 h-20 rounded-full bg-[#4E829C]/25 border border-[#6BA4BF]/40 flex items-center justify-center text-[#6BA4BF]">
                      <User className="w-10 h-10" />
                    </div>
                    <div className="text-sm font-semibold text-[#F3F6F8]">
                      3D Avatar Slot
                    </div>
                    <div className="text-xs font-mono text-[#9BB0BF]">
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
