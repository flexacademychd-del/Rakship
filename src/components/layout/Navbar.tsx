"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  Phone, 
  Mail, 
  Menu, 
  X, 
  ChevronDown, 
  ShieldCheck, 
  ArrowRight,
  Anchor,
  Users,
  Wrench,
  Compass,
  Boxes,
  FileCheck,
  ShieldAlert,
  ClipboardCheck
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "crew-management": <Users className="h-4 w-4 text-[#1689D5]" />,
  "technical-management": <Wrench className="h-4 w-4 text-[#1689D5]" />,
  "cruise-vessel-placement": <Compass className="h-4 w-4 text-[#1689D5]" />,
  "marine-spare-parts": <Boxes className="h-4 w-4 text-[#1689D5]" />,
  "flag-documentation": <FileCheck className="h-4 w-4 text-[#1689D5]" />,
  "offshore-crew-supply": <ShieldAlert className="h-4 w-4 text-[#1689D5]" />,
  "merchant-navy-recruitment": <Anchor className="h-4 w-4 text-[#1689D5]" />,
  "crew-documentation": <ClipboardCheck className="h-4 w-4 text-[#1689D5]" />,
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services", hasDropdown: true },
    { name: "Industries", href: "/industries" },
    { name: "Careers", href: "/careers", badge: "Zero Fee" },
    { name: "Gallery", href: "/gallery" },
    { name: "Insights", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Operations Ribbon (Executive Deep Navy) */}
      <div className="bg-[#063B75] text-slate-200 py-1.5 px-4 text-[11px] border-b border-[#075DA8]/50 hidden lg:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-semibold text-emerald-300 tracking-wide">24/7 Duty Desk Active</span>
            </div>
            <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors">
              <Phone className="h-3 w-3 text-[#62B7EB]" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
            <a href={`mailto:${COMPANY.emails.general}`} className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors">
              <Mail className="h-3 w-3 text-[#62B7EB]" />
              <span>{COMPANY.emails.general}</span>
            </a>
          </div>

          <div className="flex items-center gap-4 text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck className="h-3.5 w-3.5 text-[#E8A83E]" />
              <span>MLC 2006 Compliant</span>
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-emerald-300 font-semibold">₹0 Seafarer Placement Fee</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">72h Shortlists</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (Clean Light Theme) */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-md py-2.5"
            : "bg-white border-b border-slate-200/70 py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Logo & Brand Identity Lockup */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 min-w-0 shrink group">
            <div className="relative h-9 w-9 sm:h-11 sm:w-11 rounded-xl overflow-hidden bg-white border border-slate-200 p-0.5 shadow-sm group-hover:border-[#1689D5] transition-all shrink-0">
              <Image
                src="/logo.jpg"
                alt="RAK Ship Management Pvt. Ltd."
                width={44}
                height={44}
                className="h-full w-full object-contain"
                priority
              />
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="font-heading text-base sm:text-lg font-extrabold tracking-tight text-[#063B75] group-hover:text-[#1689D5] transition-colors leading-none">
                  RAK SHIP
                </span>
                <span className="hidden sm:inline-block text-[9px] px-1.5 py-0.5 rounded font-mono font-bold bg-[#EAF5FC] text-[#075DA8] border border-[#DCE8F0]">
                  PVT LTD
                </span>
              </div>
              <span className="text-[9px] sm:text-[10px] tracking-wide text-slate-500 font-medium mt-0.5 whitespace-nowrap truncate">
                Management &amp; Crewing
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
            {navLinks.map((link) => {
              const isActive = link.href === "/" 
                ? pathname === "/" 
                : pathname.startsWith(link.href);

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-[13px] xl:text-sm font-medium transition-all whitespace-nowrap ${
                        isActive
                          ? "text-[#075DA8] bg-[#EAF5FC] font-semibold"
                          : "text-[#142B40] hover:text-[#075DA8] hover:bg-slate-50"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180 text-[#075DA8]" : "text-slate-400"
                        }`}
                      />
                    </Link>

                    {/* Services Dropdown Mega Menu */}
                    {servicesOpen && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-[340px] max-w-[calc(100vw-2rem)] pt-2 z-50">
                        <div className="rounded-2xl bg-white border border-slate-200 shadow-2xl p-3">
                          <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold text-[#063B75] uppercase tracking-wider shrink-0">
                              Maritime Services
                            </span>
                            <Link
                              href="/services"
                              className="text-xs text-[#1689D5] hover:text-[#075DA8] font-semibold flex items-center gap-1 transition-colors shrink-0 whitespace-nowrap"
                            >
                              All Services <ArrowRight className="h-3 w-3" />
                            </Link>
                          </div>
                          <div className="mt-2 grid grid-cols-1 gap-1">
                            {SERVICES.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services/${s.slug}`}
                                className="flex items-start gap-2.5 px-3 py-2 rounded-xl text-xs hover:bg-[#EAF5FC] text-slate-700 hover:text-[#063B75] transition-all group"
                              >
                                <div className="mt-0.5 p-1 rounded-lg bg-slate-50 group-hover:bg-white border border-slate-100 shrink-0">
                                  {SERVICE_ICONS[s.slug] || <Anchor className="h-4 w-4 text-[#1689D5]" />}
                                </div>
                                <div className="min-w-0">
                                  <div className="font-semibold text-slate-800 group-hover:text-[#075DA8] transition-colors truncate">
                                    {s.title}
                                  </div>
                                  <div className="text-[11px] text-slate-500 line-clamp-1 font-normal">
                                    {s.shortDesc}
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] xl:text-sm transition-all whitespace-nowrap ${
                    isActive
                      ? "text-[#075DA8] bg-[#EAF5FC] font-semibold"
                      : "text-[#142B40] hover:text-[#075DA8] hover:bg-slate-50 font-medium"
                  }`}
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="inline-flex items-center px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Action CTA Button */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase bg-[#1689D5] hover:bg-[#075DA8] text-white shadow-sm hover:shadow-md transition-all whitespace-nowrap"
            >
              <span>Request Crew</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <Link
              href="/contact"
              className="px-3 py-1.5 rounded-full text-[11px] font-bold bg-[#1689D5] text-white shadow-sm whitespace-nowrap sm:hidden"
            >
              Request Crew
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="h-6 w-6 text-[#063B75]" /> : <Menu className="h-6 w-6 text-[#063B75]" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="lg:hidden fixed inset-x-0 top-full bg-white border-b border-slate-200 shadow-2xl max-h-[85vh] overflow-y-auto px-6 py-6 space-y-4">
            <div className="space-y-1">
              <Link
                href="/"
                className={`block px-3 py-2 rounded-lg text-base font-semibold ${
                  pathname === "/" ? "text-[#075DA8] bg-[#EAF5FC]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Home
              </Link>

              <Link
                href="/about"
                className={`block px-3 py-2 rounded-lg text-base font-semibold ${
                  pathname === "/about" ? "text-[#075DA8] bg-[#EAF5FC]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                About Us
              </Link>

              {/* Mobile Services Accordion */}
              <div>
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <span>Services</span>
                  <ChevronDown className={`h-4 w-4 transition-transform text-[#075DA8] ${servicesOpen ? "rotate-180" : ""}`} />
                </button>
                {servicesOpen && (
                  <div className="pl-4 pr-2 py-2 space-y-1 border-l-2 border-[#1689D5] my-1 ml-3">
                    <Link
                      href="/services"
                      className="block px-3 py-1.5 text-xs font-bold text-[#1689D5]"
                    >
                      → View All Services Overview
                    </Link>
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="block px-3 py-1.5 text-xs text-slate-700 hover:text-[#075DA8] hover:bg-slate-50 rounded-md font-medium"
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/industries"
                className={`block px-3 py-2 rounded-lg text-base font-semibold ${
                  pathname === "/industries" ? "text-[#075DA8] bg-[#EAF5FC]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Industries We Serve
              </Link>

              <Link
                href="/careers"
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-base font-semibold ${
                  pathname === "/careers" ? "text-[#075DA8] bg-[#EAF5FC]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                <span>Careers at Sea</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                  Zero Fee Pledge
                </span>
              </Link>

              <Link
                href="/gallery"
                className={`block px-3 py-2 rounded-lg text-base font-semibold ${
                  pathname === "/gallery" ? "text-[#075DA8] bg-[#EAF5FC]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Fleet &amp; Crew Gallery
              </Link>

              <Link
                href="/testimonials"
                className={`block px-3 py-2 rounded-lg text-base font-semibold ${
                  pathname === "/testimonials" ? "text-[#075DA8] bg-[#EAF5FC]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Client Testimonials
              </Link>

              <Link
                href="/blog"
                className={`block px-3 py-2 rounded-lg text-base font-semibold ${
                  pathname === "/blog" ? "text-[#075DA8] bg-[#EAF5FC]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Maritime Insights
              </Link>

              <Link
                href="/faq"
                className={`block px-3 py-2 rounded-lg text-base font-semibold ${
                  pathname === "/faq" ? "text-[#075DA8] bg-[#EAF5FC]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                FAQ Knowledgebase
              </Link>

              <Link
                href="/contact"
                className={`block px-3 py-2 rounded-lg text-base font-semibold ${
                  pathname === "/contact" ? "text-[#075DA8] bg-[#EAF5FC]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Contact &amp; Duty Desk
              </Link>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-3">
              <Link
                href="/contact"
                className="block w-full py-3 text-center rounded-xl font-bold bg-[#1689D5] hover:bg-[#075DA8] text-white shadow-md text-sm transition-colors"
              >
                Submit Crew Requirement
              </Link>
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2.5 text-center rounded-xl font-semibold border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-xs transition-colors"
              >
                24/7 WhatsApp Emergency Duty Line
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
