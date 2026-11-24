import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Cookie Policy | RAK Ship Management",
  description:
    "Cookie Policy for RAK Ship Management Pvt. Ltd. — what cookies we use, why, and how to manage or disable them.",
};

function Section({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <div className="pt-6 border-t border-slate-100 space-y-3">
      <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
        <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#063B75] text-white text-xs font-mono font-bold flex-shrink-0">{number}</span>
        {title}
      </h2>
      <div className="text-slate-600 text-sm leading-7 space-y-3 pl-8">{children}</div>
    </div>
  );
}

type CookieRow = { name: string; type: string; purpose: string; duration: string };

function CookieTable({ rows }: { rows: CookieRow[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 mt-2">
      <table className="w-full text-xs text-slate-600">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="text-left px-4 py-2.5 font-semibold text-slate-700">Cookie Name</th>
            <th className="text-left px-4 py-2.5 font-semibold text-slate-700">Type</th>
            <th className="text-left px-4 py-2.5 font-semibold text-slate-700">Purpose</th>
            <th className="text-left px-4 py-2.5 font-semibold text-slate-700">Duration</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-slate-100 last:border-0">
              <td className="px-4 py-2.5 font-mono text-slate-800">{r.name}</td>
              <td className="px-4 py-2.5">{r.type}</td>
              <td className="px-4 py-2.5">{r.purpose}</td>
              <td className="px-4 py-2.5 text-slate-400">{r.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CookiePolicyPage() {
  return (
    <div className="pt-28 pb-16 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-md space-y-6">

          {/* Header */}
          <div className="space-y-2 pb-6 border-b border-slate-100">
            <p className="text-xs font-mono text-amber-700 font-bold uppercase tracking-widest">Legal Document</p>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Cookie Policy
            </h1>
            <p className="text-xs text-slate-400 font-mono">
              Effective Date: January 1, 2025 &nbsp;•&nbsp; Last Updated: November 2026 &nbsp;•&nbsp; RAK Ship Management Pvt. Ltd.
            </p>
            <p className="text-sm text-slate-600 leading-7 pt-2">
              This Cookie Policy explains how <strong>{COMPANY.name}</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;,
              &ldquo;us&rdquo;) uses cookies and similar tracking technologies on <strong>{COMPANY.domain}</strong> to
              recognize visitors, improve site performance, and understand how our maritime services pages are used.
              We are committed to full transparency about every cookie we deploy.
            </p>
          </div>

          <Section number="1" title="What Are Cookies?">
            <p>
              Cookies are small text files stored on your device (computer, tablet, or mobile) when you visit a
              website. They allow the site to remember your actions and preferences over a period of time, so you
              don&apos;t have to re-enter information each time you visit or navigate between pages.
            </p>
            <p>
              Cookies may be <strong>session cookies</strong> (deleted when you close the browser) or{" "}
              <strong>persistent cookies</strong> (retained on your device for a set period or until manually deleted).
              They may be set by us (<em>first-party cookies</em>) or by third-party services embedded in our site
              (<em>third-party cookies</em>).
            </p>
          </Section>

          <Section number="2" title="Cookies We Use">
            <div>
              <p className="font-semibold text-slate-700 mb-2">A. Strictly Necessary Cookies</p>
              <p className="text-xs text-slate-500 mb-2">
                These cookies are essential for the website to function and cannot be disabled. They enable core
                features such as security, form submission, and navigation.
              </p>
              <CookieTable rows={[
                { name: "__Host-next-auth.csrf-token", type: "Essential", purpose: "CSRF protection for form submissions", duration: "Session" },
                { name: "next-auth.session-token", type: "Essential", purpose: "Session authentication state", duration: "Session" },
              ]} />
            </div>

            <div>
              <p className="font-semibold text-slate-700 mb-2 mt-4">B. Functional Cookies</p>
              <p className="text-xs text-slate-500 mb-2">
                These cookies remember your preferences and settings to provide a more personalized experience.
                Disabling them may affect website functionality.
              </p>
              <CookieTable rows={[
                { name: "rakship_ui_prefs", type: "Functional", purpose: "Remembers filter and display preferences", duration: "30 days" },
                { name: "rakship_region", type: "Functional", purpose: "Remembers your selected region/language preference", duration: "90 days" },
              ]} />
            </div>

            <div>
              <p className="font-semibold text-slate-700 mb-2 mt-4">C. Analytics &amp; Performance Cookies</p>
              <p className="text-xs text-slate-500 mb-2">
                These cookies help us understand how visitors interact with our website by collecting and reporting
                anonymous usage statistics. All data is aggregated and does not identify individual users.
              </p>
              <CookieTable rows={[
                { name: "_ga", type: "Analytics (Google)", purpose: "Distinguishes unique users for Google Analytics", duration: "2 years" },
                { name: "_ga_XXXXXXX", type: "Analytics (Google)", purpose: "Maintains session state for Google Analytics 4", duration: "2 years" },
                { name: "_gid", type: "Analytics (Google)", purpose: "Tracks sessions within 24-hour period", duration: "24 hours" },
              ]} />
            </div>
          </Section>

          <Section number="3" title="Third-Party Cookies">
            <p>
              We use <strong>Google Analytics 4</strong> (operated by Google LLC, USA) to analyze website traffic.
              Google Analytics may set cookies that track your use of our site and generate statistical reports.
              Google&apos;s data processing is governed by the{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-amber-700 underline">
                Google Privacy Policy
              </a>
              . We have configured Google Analytics with IP anonymization enabled, ensuring your full IP address is
              never stored.
            </p>
            <p>
              We do not use advertising, retargeting, or social media tracking cookies. No Facebook Pixel, Google Ads
              remarketing, or LinkedIn Insight Tag is deployed on this website.
            </p>
          </Section>

          <Section number="4" title="How to Manage & Disable Cookies">
            <p>
              You can manage, restrict, or delete cookies at any time through your browser settings. Disabling
              cookies will not prevent you from browsing our services or submitting a seafarer candidate registration,
              though some site features (such as saved preferences) may be affected.
            </p>
            <p>Instructions for managing cookies in common browsers:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li><strong>Google Chrome:</strong> Settings → Privacy and security → Cookies and other site data</li>
              <li><strong>Mozilla Firefox:</strong> Settings → Privacy &amp; Security → Cookies and Site Data</li>
              <li><strong>Apple Safari:</strong> Preferences → Privacy → Manage Website Data</li>
              <li><strong>Microsoft Edge:</strong> Settings → Cookies and site permissions → Cookies and site data</li>
            </ul>
            <p>
              To opt out of Google Analytics tracking across all websites, install the{" "}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-amber-700 underline">
                Google Analytics Opt-out Browser Add-on
              </a>.
            </p>
          </Section>

          <Section number="5" title="Changes to This Cookie Policy">
            <p>
              We may update this Cookie Policy periodically to reflect changes in the cookies we use or applicable
              regulations. The &ldquo;Last Updated&rdquo; date at the top will reflect any revision. We encourage you
              to review this page occasionally to stay informed.
            </p>
          </Section>

          <Section number="6" title="Contact Us">
            <p>
              If you have questions about our use of cookies or wish to exercise your data rights under GDPR, please
              refer to our <Link href="/privacy-policy" className="text-amber-700 underline font-semibold">Privacy Policy</Link> or contact us at{" "}
              <a href={`mailto:${COMPANY.emails.general}`} className="text-amber-700 font-mono font-bold hover:underline">{COMPANY.emails.general}</a>.
            </p>
          </Section>

          <div className="pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 mb-4">Need further assistance? Contact our compliance team.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#063B75] text-white text-sm font-bold hover:bg-[#075DA8] transition-colors">
              Contact Us
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
