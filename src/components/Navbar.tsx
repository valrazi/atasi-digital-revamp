"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import {
  Home, Monitor, Grid, MessageSquare, Phone, X
} from 'lucide-react';
import logoAtasi from '@/assets/icon/logo_atasi_digital.png';

const navLinks = [
  { name: 'Beranda', href: '/', icon: Home },
  { name: 'Produk', href: '/produk', icon: Monitor },
  { name: 'Portofolio', href: '/portofolio', icon: Grid },
  { name: 'Testimoni', href: '/testimoni', icon: MessageSquare },
  { name: 'Hubungi Kami', href: '/kontak', icon: Phone },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [animateLinks, setAnimateLinks] = useState(false);
  const pathname = usePathname();

  const checkActive = (href: string) => pathname === href;

  const openDrawer = () => {
    setIsOpen(true);
    setTimeout(() => setAnimateLinks(true), 80);
  };

  const closeDrawer = () => {
    setAnimateLinks(false);
    setTimeout(() => setIsOpen(false), 300);
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed left-0 right-0 z-50 flex justify-center px-3 top-4">
        <div className="w-full max-w-5xl bg-white/85 backdrop-blur-xl border border-black/[0.06] shadow-sm rounded-[18px]">
          <div className="px-4 flex justify-between h-[55px] items-center">

            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image
                src={logoAtasi}
                alt="logo"
                className="object-contain h-10 w-auto"
                priority
              />
            </Link>

            {/* Desktop */}
            <div className="items-center hidden gap-3 md:flex">
              {navLinks.map((link) => {
                const isActive = checkActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wide transition-all duration-200
                      ${isActive
                        ? 'bg-gradient-to-r from-[#FF9100] to-[#C52067] text-white shadow-sm'
                        : 'text-[#C52067] hover:bg-[#C52067]/5'
                      }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Hamburger */}
            <button
              aria-label="Toggle Menu"
              className={`md:hidden w-[34px] h-[34px] rounded-[10px] border flex flex-col items-center justify-center gap-[4px]
                transition-all duration-200
                ${isOpen
                  ? 'bg-[#C52067]/08 border-[#C52067]/25'
                  : 'bg-[#C52067]/06 border-[#C52067]/15'
                }`}
              onClick={isOpen ? closeDrawer : openDrawer}
            >
              <span className={`block w-[14px] h-[1.5px] bg-[#C52067] rounded-full transition-all duration-300
                ${isOpen ? 'translate-y-[5.5px] rotate-45' : ''}`} />
              <span className={`block w-[14px] h-[1.5px] bg-[#C52067] rounded-full transition-all duration-300
                ${isOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block w-[14px] h-[1.5px] bg-[#C52067] rounded-full transition-all duration-300
                ${isOpen ? '-translate-y-[5.5px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      <div className={`md:hidden fixed inset-0 z-[60] transition-all duration-300
        ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>

        {/* Backdrop */}
        <div
          className={`absolute inset-0 transition-all duration-300
            ${isOpen
              ? 'bg-black/30 backdrop-blur-[4px]'
              : 'bg-transparent'
            }`}
          onClick={closeDrawer}
        />

        {/* Bottom Sheet */}
        <div className={`absolute bottom-0 left-0 right-0 bg-white rounded-t-[28px] pb-6
          transition-transform duration-500 ease-[cubic-bezier(0.34,1.15,0.64,1)]
          ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}>

          {/* Handle */}
          <div className="h-1 mx-auto mt-3 mb-4 rounded-full w-9 bg-black/10" />

          {/* Header */}
          <div className="flex items-center px-5 pb-3 border-b border-black/[0.06]">
            <Image
              src={logoAtasi}
              alt="logo"
              className="h-7 w-auto object-contain"
            />
            <button
              onClick={closeDrawer}
              className="ml-auto p-1.5 rounded-lg hover:bg-gray-100"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>

          {/* Menu */}
          <div className="flex flex-col gap-1 px-4 pt-3">
            {navLinks.map((link, i) => {
              const isActive = checkActive(link.href);
              const Icon = link.icon;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={closeDrawer}
                  style={{ transitionDelay: animateLinks ? `${i * 60}ms` : '0ms' }}
                  className={`flex items-center gap-3 px-3 py-[11px] rounded-xl transition-all duration-300
                    ${animateLinks ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-3'}
                    ${isActive
                      ? 'bg-gradient-to-r from-[#FF9100]/10 to-[#C52067]/10'
                      : 'hover:bg-gray-100'
                    }
                  `}
                >
                  <div className={`w-8 h-8 rounded-[9px] flex items-center justify-center
                    ${isActive
                      ? 'bg-gradient-to-br from-[#FF9100] to-[#C52067]'
                      : 'bg-gray-100'
                    }`}>
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#C52067]'}`} />
                  </div>

                  <span className={`text-xs font-semibold
                    ${isActive ? 'text-[#C52067]' : 'text-gray-800'}`}>
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </div>

        </div>
      </div>
    </>
  );
}