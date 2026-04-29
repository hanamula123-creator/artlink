/* ================================================================
 *  lib/data.ts — SITE-WIDE CONFIG
 *  ----------------------------------------------------------------
 *  This template ships with ONLY siteConfig because layout.tsx,
 *  opengraph-image.tsx, and the admin panel all need the site name
 *  for SEO and branding.
 *
 *  All other content (nav, hero, services, portfolio, contact, etc.)
 *  is decided per project — Claude creates the data shapes and
 *  components that fit the actual requirements rather than filling
 *  in a pre-baked schema.
 * ================================================================ */

export const siteConfig = {
  name: '아트링크',
  description: '그림쟁이들의 세계 — 그림을 좋아하는 사람들이 모인 아트스튜디오',
  copyright: `${new Date().getFullYear()} 아트링크. All rights reserved.`,
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Works', href: '#works' },
  { label: 'People', href: '#people' },
]

export const stats = [
  { value: '10+', label: 'WORKS' },
  { value: '5+', label: 'ARTISTS' },
  { value: '3+', label: 'PROJECTS' },
]

export const photos = [
  { src: '/photo-1.jpg', alt: '아트링크 팀 미팅' },
  { src: '/photo-2.jpg', alt: '아트링크 팀' },
]
