import React from 'react';

export default function Footer({ brand, fullName, socials }) {
  return (
    <footer className="border-t border-white/[0.06] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A7B5]">
        <div className="flex items-center gap-2">
          <span className="font-display font-black text-sm text-[#F1F5F9]">
            {brand}
            <span className="text-[#5693AF]">.</span>
          </span>
          <span>·</span>
          <span>© 2026 {fullName}. All rights reserved.</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#5693AF] transition-colors"
          >
            GitHub
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#5693AF] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={socials.email}
            className="hover:text-[#5693AF] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
