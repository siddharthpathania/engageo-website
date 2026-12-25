'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '@/lib/constants';
import { MODULE_GROUPS, moduleHref } from '@/lib/modules';
import { cn } from '@/lib/utils';
import { MobileMenu } from './MobileMenu';

type HeaderLink = { label: string; href: string };

/** Kept short on purpose. The other pages are linked from the footer. */
const HEADER_NAV: readonly HeaderLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const;

export function Header(): JSX.Element {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;
    function onKey(event: KeyboardEvent): void {
      if (event.key === 'Escape') setServicesOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [servicesOpen]);

  useEffect(() => {
    function handleScroll(): void {
      setScrolled(window.scrollY > 8);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function isActive(href: string): boolean {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header
      onMouseLeave={() => setServicesOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
      }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || servicesOpen
          ? 'border-b border-neutral-200/70 bg-surface/95 shadow-subtle backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent backdrop-blur-0',
      )}
    >
      <div className="container">
        <div className="flex h-16 items-center justify-between gap-4 md:h-18">
          {/* Logo */}
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.name} — home`}
            className="group flex items-center gap-2"
          >
            <motion.span
              className="inline-flex"
              whileHover={{ rotate: [0, -8, 6, -4, 0], scale: 1.08 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            >
              <Image
                src="/logo.png"
                alt=""
                width={32}
                height={32}
                className="rounded-lg"
                priority
              />
            </motion.span>
            <span className="font-display text-[17px] font-semibold tracking-tight text-obsidian">
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 lg:flex"
          >
            {HEADER_NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <div
                  key={item.href}
                  className="relative flex items-center"
                  onMouseEnter={() => setServicesOpen(item.href === '/services')}
                >
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative rounded-full px-4 py-1.5 text-[14px] font-medium transition-colors',
                      active
                        ? 'text-obsidian'
                        : 'text-subtle hover:text-obsidian',
                    )}
                  >
                    {item.label}
                  </Link>
                  {item.href === '/services' ? (
                    <button
                      type="button"
                      aria-label="Show all services"
                      aria-expanded={servicesOpen}
                      aria-controls="services-menu"
                      onClick={() => setServicesOpen((open) => !open)}
                      className="-ml-2.5 mr-0.5 flex h-8 w-6 items-center justify-center rounded-full text-subtle hover:text-obsidian"
                    >
                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        className={cn('transition-transform duration-200', servicesOpen && 'rotate-180')}
                      />
                    </button>
                  ) : null}
                  {active ? (
                    <motion.span
                      layoutId="header-nav-indicator"
                      aria-hidden="true"
                      className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-primary-500"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  ) : null}
                </div>
              );
            })}
          </nav>

          {/* CTA + mobile trigger */}
          <div className="flex items-center gap-2">
            <a
              href="/login"
              className="group hidden items-center gap-1.5 rounded-full bg-obsidian px-4 py-2 text-[13px] font-medium text-surface shadow-subtle transition-all hover:shadow-card lg:inline-flex"
            >
              Login
              <ChevronRight
                size={14}
                strokeWidth={2}
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <MobileMenu nav={HEADER_NAV} />
          </div>
        </div>
      </div>

      {/* Services menu */}
      <AnimatePresence>
        {servicesOpen ? (
          <motion.div
            id="services-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full hidden border-b border-neutral-200 bg-surface shadow-large lg:block"
          >
            <div className="container grid grid-cols-4 gap-6 py-8">
              {MODULE_GROUPS.map((group) => (
                <div key={group.id}>
                  <p className="px-3 font-display text-[14px] font-semibold text-obsidian">{group.name}</p>
                  <ul className="mt-2">
                    {group.modules.map((m) => (
                      <li key={m.slug}>
                        <Link
                          href={moduleHref(m.slug)}
                          onClick={() => setServicesOpen(false)}
                          className="flex gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-primary-50"
                        >
                          <m.Icon size={18} strokeWidth={1.8} aria-hidden="true" className="mt-0.5 shrink-0 text-primary-500" />
                          <span>
                            <span className="block text-[13.5px] font-semibold leading-snug text-obsidian">{m.name}</span>
                            <span className="mt-0.5 block text-[12.5px] leading-snug text-subtle">{m.short}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
