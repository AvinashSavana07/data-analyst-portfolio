import React from 'react';

export default function Footer({ brand, fullName, socials }) {
  return (
    <footer className="border-t border-white/[0.06] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9BB0BF]">
        <div className="flex items-center gap-2">
          <span className="font-bold text-sm text-[#F3F6F8]">
            {brand}
            <span className="text-[#6BA4BF]">.</span>
          </span>
          <span>·</span>
          <span>© 2026 {fullName}. All rights reserved.</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#6BA4BF] transition-colors"
          >
            GitHub
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#6BA4BF] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={socials.email}
            className="hover:text-[#6BA4BF] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
