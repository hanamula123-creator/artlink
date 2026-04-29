import Image from 'next/image'
import { siteConfig, navLinks, stats, photos } from '@/lib/data'
import ShareButton from '@/components/ShareButton'
import ContactForm from '@/components/ContactForm'

export default function HomePage() {
  return (
    <main>

      {/* ── Navigation ─────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-[#111111]">
        <span
          className="text-white text-xl tracking-[0.2em]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          ARTLINK
        </span>
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/60 hover:text-white text-xs tracking-[0.25em] uppercase transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/60 hover:text-white text-xs tracking-[0.25em] uppercase transition-colors duration-200"
        >
          Instagram ↗
        </a>
      </nav>

      {/* ── Hero ───────────────────────────────────────── */}
      <section className="min-h-screen bg-[#111111] flex flex-col justify-end px-8 md:px-16 pb-20 pt-32 relative overflow-hidden">
        {/* 배경 사진 오버레이 */}
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/photo-2.jpg"
            alt="아트링크"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10">
          <p className="text-[#C9A97A] text-xs tracking-[0.4em] uppercase mb-8">
            아트링크 아트스튜디오
          </p>
          <h1
            className="text-[clamp(3.5rem,13vw,10rem)] text-white leading-[0.88] mb-10"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            그림쟁이들의<br />세계.
          </h1>
          <div className="flex flex-wrap gap-4 mt-2">
            <a
              href="#works"
              className="px-8 py-4 bg-white text-[#111111] text-xs tracking-[0.25em] uppercase hover:bg-[#C9A97A] hover:text-white transition-colors duration-200"
            >
              작품 보러 가기
            </a>
            <a
              href="#about"
              className="px-8 py-4 border border-white/30 text-white text-xs tracking-[0.25em] uppercase hover:border-white transition-colors duration-200"
            >
              스튜디오 소개
            </a>
          </div>
        </div>
      </section>

      {/* ── Stats ──────────────────────────────────────── */}
      <section className="bg-[#F5F0EB] py-20 px-8">
        <div className="max-w-3xl mx-auto grid grid-cols-3">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`text-center py-4 ${i < stats.length - 1 ? 'border-r border-[#1A1A1A]/15' : ''}`}
            >
              <p
                className="text-[clamp(2.5rem,7vw,5rem)] text-[#1A1A1A] leading-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {stat.value}
              </p>
              <p className="text-[10px] tracking-[0.35em] text-[#6B6560] mt-3 uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── About ──────────────────────────────────────── */}
      <section id="about" className="bg-[#F5F0EB] py-28 px-8">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[10px] tracking-[0.4em] text-[#C9A97A] uppercase mb-5">About</p>
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-[#1A1A1A] leading-tight mb-8">
              우리는<br />그림을 그립니다
            </h2>
            <p className="text-[#6B6560] leading-[1.9] text-base">
              아트링크는 그림을 좋아하는 사람들이 모인 스튜디오예요.
              <br /><br />
              대단한 작품보다 솔직한 선을 좋아하고,
              혼자보다 함께 그릴 때 더 재밌다고 믿어요.
              <br /><br />
              여기서 마음에 드는 그림을 발견했다면,
              친구에게도 보여주세요.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/photo-2.jpg"
              alt="아트링크 팀"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── Works / Gallery ────────────────────────────── */}
      <section id="works" className="bg-[#E4DDD5] py-28 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="text-[10px] tracking-[0.4em] text-[#C9A97A] uppercase mb-3">Gallery</p>
              <h2
                className="text-[clamp(2rem,5vw,3.5rem)] text-[#1A1A1A]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Works
              </h2>
            </div>
            <p className="text-[#6B6560] text-sm tracking-wide hidden md:block">아트링크의 순간들</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {photos.map((photo, i) => (
              <div key={i} className="relative aspect-square overflow-hidden group">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                  <ShareButton className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── People ─────────────────────────────────────── */}
      <section id="people" className="bg-[#F5F0EB] py-28 px-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-[10px] tracking-[0.4em] text-[#C9A97A] uppercase mb-5">People</p>
          <h2
            className="text-[clamp(2rem,5vw,3.5rem)] text-[#1A1A1A] mb-16"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            그림쟁이들
          </h2>
          <div className="relative aspect-[16/7] overflow-hidden">
            <Image
              src="/photo-1.jpg"
              alt="아트링크 팀 미팅"
              fill
              className="object-cover"
            />
          </div>
          <p className="text-[#6B6560] text-sm tracking-wide mt-6 text-center">
            각자의 선으로 세계를 그리는 사람들
          </p>
        </div>
      </section>

      {/* ── Contact Form ───────────────────────────────── */}
      <ContactForm />

      {/* ── Share CTA ──────────────────────────────────── */}
      <section className="bg-[#111111] py-36 px-8 text-center">
        <p className="text-[10px] tracking-[0.4em] text-[#C9A97A] uppercase mb-8">Share</p>
        <h2
          className="text-[clamp(2rem,7vw,5rem)] text-white leading-[0.9] mb-8"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          마음에 드는<br />그림을 발견했나요?
        </h2>
        <p className="text-white/50 text-base mb-14 tracking-wide">
          당신의 피드에도 담아가세요.
        </p>
        <ShareButton label="📤  인스타그램에 공유하기" size="lg" />
      </section>

      {/* ── Footer ─────────────────────────────────────── */}
      <footer className="bg-[#111111] border-t border-white/10 py-12 px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <span
            className="text-white text-xl tracking-[0.2em]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            ARTLINK
          </span>
          <div className="flex items-center gap-8">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white text-xs tracking-[0.25em] uppercase transition-colors"
            >
              Instagram
            </a>
            <a
              href="mailto:hanamula123@gmail.com"
              className="text-white/50 hover:text-white text-xs tracking-[0.25em] uppercase transition-colors"
            >
              Contact
            </a>
          </div>
          <p className="text-white/30 text-xs tracking-wide">
            {siteConfig.copyright}
          </p>
        </div>
      </footer>

    </main>
  )
}
