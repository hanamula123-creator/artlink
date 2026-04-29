'use client'

interface ShareButtonProps {
  className?: string
  label?: string
  size?: 'sm' | 'lg'
}

export default function ShareButton({ className = '', label = '공유하기 ↗', size = 'sm' }: ShareButtonProps) {
  const handleShare = async () => {
    const shareData = {
      title: '아트링크 — 그림쟁이들의 세계',
      text: '아트링크 아트스튜디오에서 발견한 그림이에요.',
      url: window.location.href,
    }
    if (navigator.share) {
      await navigator.share(shareData)
    } else {
      await navigator.clipboard.writeText(window.location.href)
      alert('링크가 복사되었어요!')
    }
  }

  const sizeClass = size === 'lg'
    ? 'px-10 py-5 text-sm'
    : 'px-6 py-3 text-xs'

  return (
    <button
      onClick={handleShare}
      className={`${sizeClass} bg-white text-[#111111] tracking-widest uppercase font-medium hover:bg-[#C9A97A] hover:text-white transition-colors duration-200 ${className}`}
    >
      {label}
    </button>
  )
}
