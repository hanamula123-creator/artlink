'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    const { error } = await supabase.from('contacts').insert([form])
    if (error) {
      setStatus('error')
    } else {
      setStatus('success')
      setForm({ name: '', email: '', phone: '', message: '' })
    }
  }

  return (
    <section id="contact" className="bg-[#F5F0EB] py-28 px-8">
      <div className="max-w-2xl mx-auto">
        <p className="text-[10px] tracking-[0.4em] text-[#C9A97A] uppercase mb-5">Contact</p>
        <h2
          className="text-[clamp(2rem,5vw,3.5rem)] text-[#1A1A1A] mb-14"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          문의하기
        </h2>

        {status === 'success' ? (
          <div className="py-16 text-center">
            <p className="text-2xl font-bold text-[#1A1A1A] mb-3">문의가 접수되었어요!</p>
            <p className="text-[#6B6560]">빠른 시일 내에 연락드릴게요.</p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-8 px-8 py-3 border border-[#1A1A1A]/30 text-sm tracking-widest uppercase hover:bg-[#1A1A1A] hover:text-white transition-colors"
            >
              다시 문의하기
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] tracking-[0.3em] text-[#6B6560] uppercase">이름 *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="홍길동"
                  className="bg-transparent border-b border-[#1A1A1A]/25 py-3 text-[#1A1A1A] placeholder:text-[#6B6560]/50 focus:outline-none focus:border-[#C9A97A] transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] tracking-[0.3em] text-[#6B6560] uppercase">연락처</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  placeholder="010-0000-0000"
                  className="bg-transparent border-b border-[#1A1A1A]/25 py-3 text-[#1A1A1A] placeholder:text-[#6B6560]/50 focus:outline-none focus:border-[#C9A97A] transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] tracking-[0.3em] text-[#6B6560] uppercase">이메일 *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="hello@example.com"
                className="bg-transparent border-b border-[#1A1A1A]/25 py-3 text-[#1A1A1A] placeholder:text-[#6B6560]/50 focus:outline-none focus:border-[#C9A97A] transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] tracking-[0.3em] text-[#6B6560] uppercase">문의 내용 *</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="문의 내용을 입력해주세요"
                className="bg-transparent border-b border-[#1A1A1A]/25 py-3 text-[#1A1A1A] placeholder:text-[#6B6560]/50 focus:outline-none focus:border-[#C9A97A] transition-colors resize-none"
              />
            </div>

            {status === 'error' && (
              <p className="text-red-500 text-sm">전송 중 오류가 발생했어요. 다시 시도해주세요.</p>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="mt-4 px-10 py-4 bg-[#1A1A1A] text-white text-xs tracking-[0.25em] uppercase hover:bg-[#C9A97A] transition-colors disabled:opacity-50 self-start"
            >
              {status === 'loading' ? '전송 중...' : '문의 보내기'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
