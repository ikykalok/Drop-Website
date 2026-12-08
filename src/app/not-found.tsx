"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, Menu, X } from "lucide-react";
import { useApp } from "@/components/jellykit/AppContext";
import { DropLogo } from "@/components/jellykit/CategoryIcon";

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_234424_b1332b69-2e69-4302-8dbc-40f86846afbd.mp4";

function DropBrandLogo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <DropLogo size={28} />
      <span className="text-white font-black tracking-[-0.03em] text-lg sm:text-xl">
        DROP
      </span>
    </Link>
  );
}

export default function NotFoundPage() {
  const { strings } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scaleY, setScaleY] = useState(1);
  const textRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: strings.home || "Home", href: "/" },
    { label: "Blog", href: "/blog/" },
    { label: strings.privacy || "Privacy", href: "/privacy/" },
    { label: strings.contact || "Contact", href: "/contact/" },
  ];

  // Measure the "404" text height and compute the dynamic vertical scale.
  useEffect(() => {
    const measure = () => {
      const el = textRef.current;
      if (!el) return;
      const height = el.offsetHeight;
      if (height > 0) {
        setScaleY((window.innerHeight / height) * 1.4);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div
      className="relative w-full h-[100dvh] overflow-hidden flex flex-col"
      style={{ background: "linear-gradient(to bottom, #FF8233, #FDAC55)" }}
    >
      {/* Background "404" text + oval layer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.8,
          WebkitMaskImage: "linear-gradient(to bottom, black 40%, transparent 95%)",
          maskImage: "linear-gradient(to bottom, black 40%, transparent 95%)",
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            ref={textRef}
            className="text-white font-black leading-none tracking-tighter whitespace-nowrap"
            style={{
              fontSize: "clamp(80px, 33vw, 560px)",
              transform: `scale(1.15, ${scaleY * 1.4})`,
            }}
          >
            404
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="bg-white rounded-full h-[22vh] sm:h-[26vh] md:h-[50vh]"
            style={{
              width: "clamp(120px, 20vw, 400px)",
              transform: `scaleY(${scaleY})`,
              transformOrigin: "center",
            }}
          />
        </div>
      </div>

      {/* Center video — perfectly centered in the viewport */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[92vw] h-[60vh] sm:w-[70vw] sm:h-[65vh] md:w-[58vw] md:h-[72vh] max-h-[70dvh]">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-contain pointer-events-none mix-blend-darken"
          >
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Navigation bar */}
      <nav className="relative z-20 flex flex-row items-center justify-between px-4 sm:px-6 md:px-12 py-4 sm:py-5">
        <DropBrandLogo />

        <div className="hidden md:flex gap-1.5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 text-sm font-semibold rounded-full bg-white hover:opacity-90 transition-colors"
              style={{ color: "#F16524" }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-white hover:opacity-90 transition-colors cursor-pointer"
          style={{ backgroundColor: "#F16524" }}
          aria-label="Open menu"
        >
          <Menu className="w-4 h-4" />
          <span className="text-sm font-medium hidden sm:inline">Menu</span>
        </button>
      </nav>

      {/* Bottom content */}
      <div className="relative z-30 mt-auto pb-8 sm:pb-16 flex flex-col items-center text-center px-4">
        <h1 className="text-white text-lg sm:text-xl md:text-2xl font-medium mb-3 sm:mb-4 text-balance">
          Oops, this page doesn&apos;t exist!
        </h1>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 rounded-full text-white font-semibold text-sm sm:text-base hover:scale-105 hover:shadow-lg transition-all"
          style={{ backgroundColor: "#F16524" }}
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          Back to Home
        </Link>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen ? "visible" : "invisible"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />

        {/* Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-full sm:w-[380px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          style={{
            background: "linear-gradient(135deg, #FF6B1A 0%, #FF9642 100%)",
          }}
        >
          {/* Panel header */}
          <div className="flex items-center justify-between px-6 py-5">
            <DropBrandLogo />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Menu items */}
          <div className="flex flex-col gap-3 px-6 pt-2">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`px-6 py-4 text-lg font-semibold text-white rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300 ${
                  menuOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
                style={{
                  transitionDelay: menuOpen ? `${150 + i * 60}ms` : "0ms",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className={`flex items-center justify-center gap-2 w-full py-4 rounded-full bg-white font-semibold text-base hover:scale-[1.02] transition-all duration-300 ${
                menuOpen ? "opacity-100" : "opacity-0"
              }`}
              style={{
                color: "#F16524",
                transitionDelay: menuOpen ? "450ms" : "0ms",
              }}
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
