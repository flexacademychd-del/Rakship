import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy | RAK Ship Management",
  description:
    "Privacy Policy and data processing commitment of RAK Ship Management Pvt. Ltd. — how we collect, use, retain, and protect personal data in compliance with GDPR and applicable maritime regulations.",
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

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-16 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-md space-y-6">

          {/* Header */}
          <div className="space-y-2 pb-6 border-b border-slate-100">
            <p className="text-xs font-mono text-amber-700 font-bold uppercase tracking-widest">Legal Document</p>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-xs text-slate-400 font-mono">
              Effective Date: January 1, 2025 &nbsp;•&nbsp; Last Updated: November 2026 &nbsp;•&nbsp; RAK Ship Management Pvt. Ltd.
            </p>
            <p className="text-sm text-slate-600 leading-7 pt-2">
              At <strong>{COMPANY.name}</strong> (&ldquo;RAK Ship&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), we take the
              privacy of our shipowner clients, technical partners, and seafarer candidates with the highest degree of
              diligence. This Privacy Policy describes how we collect, use, retain, and protect personal information
              through <strong>{COMPANY.domain}</strong> and all associated services. It is designed to comply with the
              General Data Protection Regulation (GDPR), the Information Technology Act 2000 (India), and applicable
              Maritime Labour Convention (MLC 2006) standards.
            </p>
          </div>

          <Section number="1" title="Information We Collect">
            <p>Depending on your interaction with our services, we collect the following categories of personal data:</p>
            <div className="space-y-3">
              <div>
                <p className="font-semibold text-slate-700">A. Contact Form Submissions (all visitors)</p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-slate-500 mt-1">
                  <li>Full name, email address, phone/WhatsApp number</li>
                  <li>Company or vessel name, nature of inquiry</li>
                  <li>Message content and any uploaded documents</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-slate-700">B. Shipowners, Charterers &amp; Fleet Managers</p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-slate-500 mt-1">
                  <li>Company entity name, registered address, VAT/IMO company number</li>
                  <li>Vessel technical specifications and manning matrix parameters</li>
                  <li>Operational contact details of crewing superintendents</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-slate-700">C. Seafarers &amp; Marine Officers (Recruitment)</p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-slate-500 mt-1">
                  <li>Full legal name, date of birth, nationality, passport number and expiry</li>
                  <li>Continuous Discharge Certificate (CDC / Seaman&apos;s Book) numbers</li>
                  <li>Certificates of Competency (CoC), STCW endorsements, flag state licenses</li>
                  <li>Medical fitness certificates (PEME) and medical history relevant to fitness-for-duty</li>
                  <li>Sea service discharge logs, employer references</li>
                  <li>Bank account details for family allotment processing</li>
                  <li>Next of kin details for emergency notification</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-slate-700">D. Automatically Collected Technical Data</p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-slate-500 mt-1">
                  <li>IP address (anonymized), browser type, and device information</li>
                  <li>Pages visited, time on site, referral source (via Google Analytics)</li>
                  <li>Cookies (see our <Link href="/cookie-policy" className="text-amber-700 underline">Cookie Policy</Link>)</li>
                </ul>
              </div>
            </div>
          </Section>

          <Section number="2" title="How We Use Your Data">
            <p>We process personal data only for specific, legitimate, and documented purposes:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li><strong>Business inquiries:</strong> Responding to shipowner inquiries, preparing crew proposals, and onboarding fleet management clients.</li>
              <li><strong>Seafarer recruitment:</strong> Verifying maritime qualifications with flag administrations (DG Shipping, Panama Maritime Authority, Liberian Registry), obtaining Certificates of Receipt of Application (CRA), arranging visas, and executing Seafarer Employment Agreements (SEA).</li>
              <li><strong>Legal compliance:</strong> Meeting obligations under MLC 2006, STCW Convention, SOLAS, and Indian Merchant Shipping Act 1958.</li>
              <li><strong>Service improvement:</strong> Analysing anonymized usage statistics to improve website navigation and service offerings.</li>
              <li><strong>Communication:</strong> Sending service-related updates, renewal reminders for certifications, and emergency crew communications.</li>
            </ul>
            <p className="text-xs text-slate-400 italic">We rely on <strong>legitimate interest</strong> (GDPR Art. 6(1)(f)) for business inquiries and <strong>contractual necessity</strong> (Art. 6(1)(b)) for seafarer recruitment processing.</p>
          </Section>

          <Section number="3" title="Data Retention">
            <p>We retain personal data only for as long as necessary for its stated purpose or as required by law:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li><strong>Contact form submissions:</strong> 2 years from last contact, unless a commercial relationship is established.</li>
              <li><strong>Active seafarer records:</strong> Duration of contractual relationship plus 5 years, in line with MLC 2006 and national seafarer registry requirements.</li>
              <li><strong>Inactive seafarer candidates:</strong> 3 years from last application update, then deleted or anonymized.</li>
              <li><strong>Shipowner contracts:</strong> 7 years from contract termination for financial and audit compliance.</li>
              <li><strong>Website analytics:</strong> 26 months (Google Analytics default retention).</li>
            </ul>
          </Section>

          <Section number="4" title="Data Security">
            <p>
              We implement technical and organizational measures to protect personal data against unauthorized access,
              alteration, disclosure, or destruction:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li>TLS/SSL encryption for all data in transit on our website.</li>
              <li>Access-controlled internal document management systems with role-based permissions.</li>
              <li>Seafarer records stored in encrypted databases accessible only to authorized crewing officers.</li>
              <li>Regular security reviews and staff training on data protection obligations.</li>
            </ul>
            <p>
              In the event of a data breach affecting your rights, we will notify affected individuals and relevant
              supervisory authorities within 72 hours of becoming aware, in line with GDPR Article 33.
            </p>
          </Section>

          <Section number="5" title="Third-Party Sharing">
            <p>
              We do <strong>not</strong> sell, rent, or monetize personal data to any marketing third parties. Data
              is shared only with verified parties strictly necessary to execute our services:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li><strong>Flag State Registries</strong> (DG Shipping, Panama, Liberia, Marshall Islands) for qualification verification and CRA issuance.</li>
              <li><strong>Shipowners / Fleet Managers</strong> for crew placement under their vessels — data shared only after the seafarer&apos;s written consent via their signed SEA.</li>
              <li><strong>Port Agents &amp; P&amp;I Correspondents</strong> for crew change coordination, immigration clearance.</li>
              <li><strong>PEME Medical Clinics</strong> for pre-employment medical examination scheduling.</li>
              <li><strong>Google Analytics</strong> for anonymized website usage statistics. Google&apos;s privacy terms apply.</li>
            </ul>
          </Section>

          <Section number="6" title="Cookie Usage">
            <p>
              Our website uses essential, functional, and analytics cookies. You may control cookie preferences through
              your browser settings at any time. For full details, please read our{" "}
              <Link href="/cookie-policy" className="text-amber-700 underline font-semibold">Cookie Policy</Link>.
            </p>
          </Section>

          <Section number="7" title="Your Rights Under GDPR">
            <p>If you are located in the European Economic Area (EEA) or the United Kingdom, you have the right to:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li><strong>Access:</strong> Request a copy of personal data we hold about you.</li>
              <li><strong>Rectification:</strong> Correct inaccurate or incomplete data.</li>
              <li><strong>Erasure (&ldquo;right to be forgotten&rdquo;):</strong> Request deletion of data where no legal basis remains for retention.</li>
              <li><strong>Restriction:</strong> Restrict processing while a dispute is resolved.</li>
              <li><strong>Portability:</strong> Receive your data in a structured, machine-readable format.</li>
              <li><strong>Objection:</strong> Object to processing based on legitimate interest.</li>
            </ul>
            <p>To exercise any of these rights, contact our Data Protection Officer at <a href={`mailto:${COMPANY.emails.general}`} className="text-amber-700 font-mono font-bold hover:underline">{COMPANY.emails.general}</a>. We respond within 30 days.</p>
          </Section>

          <Section number="8" title="Contact Us Regarding Your Data">
            <p>
              For inquiries, data corrections, data removal requests, or to lodge a concern about how your data is
              handled, please contact:
            </p>
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-xs text-slate-600 space-y-1 not-prose">
              <p className="font-bold text-slate-900">{COMPANY.name}</p>
              <p>Attn: Compliance &amp; Data Protection Officer</p>
              <p>Email: <a href={`mailto:${COMPANY.emails.general}`} className="text-amber-700 font-mono font-bold hover:underline">{COMPANY.emails.general}</a></p>
            </div>
            <p>
              You also have the right to lodge a complaint with your local data protection supervisory authority if
              you believe your data has been processed unlawfully.
            </p>
          </Section>

          <div className="pt-6 border-t border-slate-100 text-center">
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#063B75] text-white text-sm font-bold hover:bg-[#075DA8] transition-colors">
              Contact Us With Any Question
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
