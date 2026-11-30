import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';

const DEFAULT_YOUTUBE_VIDEO_ID = '0n4O8xzfkSw';

export interface VideoHeroProps {
  /** Visual framing tailored to either the Home landing page or the Media Hub archive */
  variant?: 'home' | 'media';
  /** Optional override for the YouTube video ID */
  videoId?: string;
  /** Optional section kicker */
  kicker?: string;
  /** Optional editorial heading */
  title?: string;
  /** Optional concise editorial summary */
  description?: string;
}

export function VideoHero({
  variant = 'home',
  videoId = DEFAULT_YOUTUBE_VIDEO_ID,
  kicker = 'Official Promotional Film · Silver Jubilee 2026',
  title = 'Rang Welfare Society — Twenty-Five Years of Unity & Service',
  description = 'Watch the official Rang Welfare Society promotional film documenting Village Rang, its nine founding clans, living Nyishi heritage, and a quarter-century of organised community stewardship.',
}: VideoHeroProps) {
  const isDark = variant === 'home';
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?controls=1&rel=0&playsinline=1`;
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

  return (
    <section
      data-testid="video-hero"
      aria-labelledby="video-hero-heading"
      className={
        isDark
          ? 'py-16 sm:py-24 bg-[#0F2C1E] text-[#F9F6EF] border-t border-b border-[#B88A3E]/30'
          : 'mb-14 pb-12 border-b border-[#D8CEB8]'
      }
    >
      <div className={isDark ? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' : ''}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <p
              className={`text-xs uppercase tracking-[0.18em] font-semibold ${
                isDark ? 'text-[#E3C17A]' : 'text-[#8E6520]'
              }`}
            >
              {kicker}
            </p>
            <h2
              id="video-hero-heading"
              className={`mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight ${
                isDark ? 'text-[#F9F6EF]' : 'text-[#143A28]'
              }`}
            >
              {title}
            </h2>
            <p
              className={`mt-3 text-sm sm:text-base leading-relaxed max-w-2xl ${
                isDark ? 'text-[#DDD5C2]' : 'text-[#4A524C]'
              }`}
            >
              {description}
            </p>
          </div>

          {isDark && (
            <Link
              to="/media/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E3C17A] hover:text-[#F9F6EF] transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
            >
              <span>Explore Media Hub</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        <div
          className={`rounded-sm overflow-hidden border ${
            isDark
              ? 'bg-[#091C12] border-[#B88A3E]/40 shadow-xl'
              : 'bg-[#0F2C1E] border-[#D8CEB8] shadow-sm'
          }`}
        >
          <div className="relative w-full aspect-video bg-[#081910]">
            <iframe
              src={embedUrl}
              title="Rang Welfare Society — Official Silver Jubilee Promotional Film"
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 w-full h-full border-0 block"
            />
          </div>

          <div
            className={`px-4 sm:px-6 py-3.5 border-t flex flex-wrap items-center justify-between gap-3 ${
              isDark
                ? 'bg-[#123323] border-[#B88A3E]/25 text-[#DDD5C2]'
                : 'bg-[#143A28] border-[#B88A3E]/30 text-[#E6E0D0]'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#DDD5C2]">
              <span className="font-medium text-[#F9F6EF]">Official RWS Film</span>
              <span aria-hidden="true" className="text-[#B88A3E]">
                ·
              </span>
              <span className="font-mono tabular-nums">Original 4K UHD</span>
              <span aria-hidden="true" className="text-[#B88A3E]">
                ·
              </span>
              <span className="font-mono tabular-nums">06:44</span>
            </div>

            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E3C17A] hover:text-[#F9F6EF] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Watch on YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
