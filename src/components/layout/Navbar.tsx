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
  ArrowRight
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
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
    { name: "Services", href: "/services", hasDropdown: true },
    { name: "Industries", href: "/industries" },
    { name: "Careers", href: "/careers", badge: "Zero Fee" },
    { name: "About Us", href: "/about" },
    { name: "FAQ", href: "/faq" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      {/* Top Operations Ribbon (Maritime Executive Navy Ribbon) */}
      <div className="bg-[#0a2342] text-slate-200 py-1.5 px-4 text-xs border-b border-navy-800 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-semibold text-emerald-400">24/7 Duty Desk Active</span>
            </div>
            <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="h-3.5 w-3.5 text-amber-400" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
            <a href={`mailto:${COMPANY.emails.general}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="h-3.5 w-3.5 text-sky-400" />
              <span>{COMPANY.emails.general}</span>
            </a>
          </div>

          <div className="flex items-center gap-4 text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
              <span>MLC 2006 Certified</span>
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-emerald-400 font-semibold">₹0 Seafarer Placement Fee</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">72h Shortlists</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (Clean Light Theme) */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-md py-3"
            : "bg-white/90 backdrop-blur-md border-b border-slate-200/60 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-12 w-12 rounded-xl overflow-hidden bg-slate-50 border border-slate-200 p-0.5 shadow-sm group-hover:border-amber-500 transition-colors shrink-0">
              <Image
                src="/logo.jpg"
                alt="RAK Ship Management Pvt. Ltd."
                width={48}
                height={48}
                className="h-full w-full object-contain"
                priority
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-amber-600 transition-colors">
                  RAK SHIP
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-[#0a2342] font-mono font-bold border border-slate-200 hidden sm:inline-block">
                  PVT LTD
                </span>
              </div>
              
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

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
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        pathname.startsWith("/services")
                          ? "text-amber-600 bg-amber-50"
                          : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180 text-amber-600" : ""
                        }`}
                      />
                    </Link>

                    {/* Services Dropdown */}
                    {servicesOpen && (
                      <div className="absolute top-full left-0 w-80 pt-2 z-50">
                        <div className="rounded-2xl bg-white border border-slate-200 shadow-2xl p-2.5">
                          <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                              Our Specializations
                            </span>
                            <Link
                              href="/services"
                              className="text-xs text-amber-600 font-semibold hover:underline flex items-center gap-1"
                            >
                              All Services <ArrowRight className="h-3 w-3" />
                            </Link>
                          </div>
                          <div className="mt-1 space-y-0.5">
                            {SERVICES.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services/${s.slug}`}
                                className="block px-3 py-2 rounded-xl text-xs hover:bg-slate-50 text-slate-700 hover:text-[#0a2342] transition-all group"
                              >
                                <div className="font-semibold group-hover:text-amber-600 transition-colors">
                                  {s.title}
                                </div>
                                <div className="text-[11px] text-slate-500 line-clamp-1">{s.shortDesc}</div>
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
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "text-amber-600 bg-amber-50 font-semibold"
                      : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="ml-1.5 px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold tracking-wide uppercase bg-amber-600 text-white shadow-md hover:bg-amber-700 hover:shadow-lg transition-all"
            >
              <span>Request Crew</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/contact"
              className="px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-600 text-white sm:hidden"
            >
              Request Crew
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="lg:hidden fixed inset-x-0 top-full bg-white border-b border-slate-200 shadow-2xl max-h-[85vh] overflow-y-auto px-6 py-6 space-y-4">
            <div className="space-y-1">
              <Link
                href="/"
                className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                Home
              </Link>

              {/* Mobile Services Accordion */}
              <div>
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-100"
                >
                  <span>Services</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180 text-amber-600" : ""}`} />
                </button>
                {servicesOpen && (
                  <div className="pl-4 pr-2 py-2 space-y-1 border-l-2 border-amber-500/40 my-1 ml-3">
                    <Link
                      href="/services"
                      className="block px-3 py-1.5 text-xs font-bold text-amber-600"
                    >
                      → View All Services Overview
                    </Link>
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="block px-3 py-1.5 text-xs text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md font-medium"
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/industries"
                className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                Industries
              </Link>

              <Link
                href="/careers"
                className="flex items-center justify-between px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                <span>Careers at Sea</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                  Zero Fee Pledge
                </span>
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                About Us
              </Link>
              <Link
                href="/faq"
                className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                FAQ Knowledgebase
              </Link>
              <Link
                href="/testimonials"
                className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                Client Testimonials
              </Link>
              <Link
                href="/gallery"
                className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                Fleet &amp; Crew Gallery
              </Link>
              <Link
                href="/blog"
                className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                Maritime Blog
              </Link>
              <Link
                href="/contact"
                className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                Contact &amp; Duty Desk
              </Link>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-3">
              <Link
                href="/contact"
                className="block w-full py-3 text-center rounded-xl font-bold bg-amber-600 text-white shadow-md text-sm"
              >
                Submit Crew Requirement
              </Link>
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2.5 text-center rounded-xl font-semibold border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-xs"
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
