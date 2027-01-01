'use client'

import { useCallback, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { FM_BLUE, FM_INDIGO, FM_NAVY } from '@/components/global/theme'

const NAV_LINKS = [
  { name: 'Home', href: '/global' },
  { name: 'Services', href: '/global#services' },
  { name: 'Industries', href: '/global#industries' },
  { name: 'Countries', href: '/global#countries' },
  { name: 'Why FinMates', href: '/global#why-finmates' },
  { name: 'About Us', href: '/global#leadership' },
  { name: 'Book a Consultation', href: '/global#enquiry', cta: true },
]

const SECTION_IDS = [
  'services',
  'industries',
  'countries',
  'why-finmates',
  'leadership',
  'compare-models',
  'technology',
  'enquiry',
]

function getHeaderOffset() {
  const header = document.querySelector<HTMLElement>('header[aria-label="FinMates Global"]')
  return (header?.getBoundingClientRect().height ?? 112) + 12
}

function scrollToSection(id: string, smooth = true) {
  const el = document.getElementById(id)
  if (!el) return false
  const top = el.getBoundingClientRect().top + window.scrollY - getHeaderOffset()
  window.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' })
  return true
}

export default function GlobalHeader() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const isGlobal = pathname?.startsWith('/global') ?? true
  const countryPaths = ['/global/uae', '/global/uk', '/global/usa', '/global/canada', '/global/australia']
  const countryPath = countryPaths.find((path) => pathname === path || pathname?.startsWith(`${path}/`))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 2)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
    }
  }, [menuOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Keep section tops clear of the fixed Global header (Global pages only)
  useEffect(() => {
    if (!pathname?.startsWith('/global')) return

    const applyOffset = () => {
      const offset = `${getHeaderOffset()}px`
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id)
        if (el) el.style.scrollMarginTop = offset
      })
    }

    applyOffset()
    window.addEventListener('resize', applyOffset)
    return () => {
      window.removeEventListener('resize', applyOffset)
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id)
        if (el) el.style.scrollMarginTop = ''
      })
    }
  }, [pathname, menuOpen])

  // Landing on /global#section (or UAE) — scroll with header offset
  useEffect(() => {
    if (!pathname?.startsWith('/global')) return
    const hash = window.location.hash.replace(/^#/, '')
    if (!hash) return

    const timer = window.setTimeout(() => scrollToSection(hash, true), 80)
    return () => window.clearTimeout(timer)
  }, [pathname])

  const closeMenu = () => setMenuOpen(false)

  const resolveHref = (href: string) => {
    if (!href.includes('#')) return href
    const hash = href.split('#')[1]
    if (!hash) return href

    // Keep visitors on a country page for sections that exist there
    if (countryPath && ['services', 'industries', 'leadership', 'enquiry', 'compare-models', 'technology'].includes(hash)) {
      return `${countryPath}#${hash}`
    }
    return href
  }

  const onNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      closeMenu()
      if (!href.includes('#')) return

      const [pathPart, hash] = href.split('#')
      if (!hash) return

      const targetPath = pathPart || pathname || '/global'
      const onSamePage = targetPath === pathname

      if (!onSamePage) return

      e.preventDefault()
      window.history.pushState(null, '', `#${hash}`)
      // Wait a tick so mobile menu can collapse before measuring header height
      window.requestAnimationFrame(() => {
        window.setTimeout(() => scrollToSection(hash, true), menuOpen ? 120 : 0)
      })
    },
    [pathname, menuOpen],
  )

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 w-full transition-shadow"
      style={{
        backgroundColor: '#ffffff',
        boxShadow: scrolled ? '0 10px 30px rgba(16,36,62,0.10)' : 'none',
      }}
      aria-label="FinMates Global"
    >
      {/* India / Global switch */}
      <div
        className="border-b"
        style={{ backgroundColor: FM_NAVY, borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <div className="mx-auto max-w-[90rem] px-4 md:px-10 flex items-center justify-end gap-1 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wide">
          <a
            href="/"
            className="px-2.5 py-1 rounded-sm transition-colors"
            style={{
              color: isGlobal ? 'rgba(255,255,255,0.65)' : '#ffffff',
              backgroundColor: isGlobal ? 'transparent' : FM_BLUE,
            }}
          >
            FinMates India
          </a>
          <span className="text-white/35 px-0.5" aria-hidden>
            |
          </span>
          <a
            href="/global"
            className="px-2.5 py-1 rounded-sm transition-colors"
            style={{
              color: '#ffffff',
              backgroundColor: isGlobal ? FM_BLUE : 'transparent',
            }}
            aria-current={isGlobal ? 'page' : undefined}
          >
            FinMates Global
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-[90rem] px-4 md:px-10 py-2.5 lg:py-3 flex items-center justify-between gap-4">
        <a href="/global" className="shrink-0" aria-label="FinMates Global home">
          <img
            src="/global/finmates-global-logo.png"
            alt="FinMates Global — Your Finance Team Beyond Borders"
            className="h-12 sm:h-14 lg:h-[4.75rem] w-auto object-contain"
            style={{ imageRendering: 'auto' }}
          />
        </a>

        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-2">
          {NAV_LINKS.map((link) => {
            const href = resolveHref(link.href)
            if (link.cta) {
              return (
                <a
                  key={link.name}
                  href={href}
                  onClick={(e) => onNavClick(e, href)}
                  className="ml-2 inline-flex items-center px-4 py-2 rounded-md text-[13px] font-bold text-white transition-[filter] hover:brightness-105"
                  style={{ backgroundColor: FM_BLUE }}
                >
                  {link.name}
                </a>
              )
            }
            return (
              <a
                key={link.name}
                href={href}
                onClick={(e) => onNavClick(e, href)}
                className="px-2.5 xl:px-3 py-2 text-[13px] xl:text-[16px] font-bold transition-colors "
                style={{ color: FM_INDIGO }}
              >
                {link.name}
              </a>
            )
          })}
        </nav>

        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-white"
          style={{ backgroundColor: FM_BLUE }}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height] duration-300 ease-out border-t border-slate-100 ${
          menuOpen ? 'max-h-[100vh]' : 'max-h-0'
        }`}
        style={{ backgroundColor: '#ffffff' }}
      >
        <ul className="px-4 py-3 space-y-1 pb-6">
          {NAV_LINKS.map((link) => {
            const href = resolveHref(link.href)
            return (
              <li key={link.name}>
                <a
                  href={href}
                  onClick={(e) => onNavClick(e, href)}
                  className={`block px-3 py-3 text-[15px] font-semibold rounded-md ${
                    link.cta ? 'text-white text-center mt-2' : ''
                  }`}
                  style={
                    link.cta
                      ? { backgroundColor: FM_BLUE }
                      : { color: FM_INDIGO, borderBottom: '1px solid #eef2f7' }
                  }
                >
                  {link.name}
                </a>
              </li>
            )
          })}
          <li className="pt-3 px-1">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <a href="/" className="text-slate-500 hover:text-slate-800" onClick={closeMenu}>
                FinMates India
              </a>
              <span className="text-slate-300">|</span>
              <a href="/global" style={{ color: FM_BLUE }} onClick={closeMenu}>
                FinMates Global
              </a>
            </div>
          </li>
        </ul>
      </div>
    </header>
  )
}
