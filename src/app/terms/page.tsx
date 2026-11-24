import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Terms & Conditions | RAK Ship Management",
  description:
    "Terms and conditions governing use of the RAK Ship Management Pvt. Ltd. website and maritime crewing services, including seafarer zero-fee guarantee and governing law.",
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

export default function TermsPage() {
  return (
    <div className="pt-28 pb-16 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-md space-y-6">

          {/* Header */}
          <div className="space-y-2 pb-6 border-b border-slate-100">
            <p className="text-xs font-mono text-amber-700 font-bold uppercase tracking-widest">Legal Document</p>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs text-slate-400 font-mono">
              Effective Date: January 1, 2025 &nbsp;•&nbsp; Last Updated: November 2026 &nbsp;•&nbsp; RAK Ship Management Pvt. Ltd.
            </p>
            <p className="text-sm text-slate-600 leading-7 pt-2">
              Welcome to <strong>{COMPANY.domain}</strong>. By accessing this website, requesting crewing services, or
              submitting a seafarer registration profile, you agree to be bound by the following Terms &amp; Conditions.
              Please read them carefully. If you do not agree, please discontinue use of this website.
            </p>
          </div>

          <Section number="1" title="Use of Website">
            <p>
              This website and its contents are operated by <strong>{COMPANY.name}</strong>, a ship management and
              crew recruitment company incorporated under the laws of India. Access to this website is provided on
              an &ldquo;as is&rdquo; basis for informational purposes only.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li>You may access and browse this website for personal or professional research purposes.</li>
              <li>You may not reproduce, redistribute, or commercially exploit any content without prior written consent.</li>
              <li>You must not use this website in any manner that is unlawful, deceptive, or harmful to third parties.</li>
              <li>Automated scraping, crawling, or data harvesting without prior written authorization is prohibited.</li>
            </ul>
          </Section>

          <Section number="2" title="No Contractual Obligation from Browsing">
            <p>
              Browsing this website, downloading brochures, or reading service descriptions does not create any contractual
              or legal obligation between you and <strong>{COMPANY.name}</strong>. A formal commercial relationship is
              established only upon execution of a written Crew Management Agreement, Technical Management Agreement, or
              Seafarer Employment Agreement (SEA) signed by both parties.
            </p>
            <p>
              Enquiries submitted through our contact forms, WhatsApp, or email constitute an expression of interest only
              and do not constitute an offer or acceptance in the legal sense.
            </p>
          </Section>

          <Section number="3" title="Seafarers: Zero Recruitment Fee Guarantee">
            <p>
              In strict compliance with <strong>MLC 2006 Regulation 1.4</strong> and Standard A1.4:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li><strong>No fee of any kind</strong> is charged to seafarers or candidates for registration, documentation assistance, visa processing, medical guidance, placement, or joining-related logistics. This policy is absolute and unconditional.</li>
              <li>Any individual or entity soliciting money from seafarers while claiming to represent RAK Ship Management is acting fraudulently. Such persons are not our agents or representatives.</li>
              <li>Victims of such fraud should report immediately to the nearest DG Shipping office and to us at <a href={`mailto:${COMPANY.emails.general}`} className="text-amber-700 font-mono font-bold hover:underline">{COMPANY.emails.general}</a>.</li>
              <li>Official communications from our company are issued only from <strong>@{COMPANY.domain}</strong> email addresses.</li>
            </ul>
          </Section>

          <Section number="4" title="Intellectual Property">
            <p>
              All content on this website — including but not limited to text, graphics, logos, service names, vessel
              photographs, data, and compiled maritime knowledge — is the intellectual property of{" "}
              <strong>{COMPANY.name}</strong> or is used under license from its respective owners.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li>Reproduction, modification, distribution, or public display of any content without express written permission is prohibited.</li>
              <li>Third-party trademarks, certification marks (e.g. MLC, ISM, ISPS), and flag state logos referenced on this site belong to their respective owners.</li>
              <li>Linking to this website from external resources is permitted provided it does not misrepresent our services or brand identity.</li>
            </ul>
          </Section>

          <Section number="5" title="Accuracy of Information Submitted">
            <p>
              Seafarers, officers, and corporate clients submitting information through our website or directly to our
              office warrant that:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li>All certificates, CDC logs, sea-service records, and competency documents provided are authentic, unaltered, and currently valid.</li>
              <li>Submission of falsified, forged, or fraudulent maritime credentials constitutes an offence under applicable national maritime law and results in immediate disqualification, reporting to the Directorate General of Shipping, and permanent blacklisting across our client fleets.</li>
              <li>Corporate clients warrant that all vessel operational data shared with our crewing desk is accurate and does not misrepresent the working conditions or trading area of the vessel.</li>
            </ul>
          </Section>

          <Section number="6" title="Limitation of Liability">
            <p>
              To the maximum extent permitted by applicable law:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li><strong>{COMPANY.name}</strong> is not liable for any indirect, incidental, consequential, or punitive damages arising from your use of this website or our services.</li>
              <li>While we take every precaution to verify crew credentials and fitness, final acceptance of any crew member remains with the shipowner or master. Liabilities regarding vessel navigation, cargo carriage, and maritime accidents are governed by the bilateral management contract and applicable maritime law (including UNCLOS, SOLAS, and MLC 2006).</li>
              <li>We are not responsible for the content of external websites linked to or from this site.</li>
              <li>Service interruptions, website downtime, or errors in content do not entitle any party to compensation.</li>
            </ul>
          </Section>

          <Section number="7" title="Maritime Services Disclaimer">
            <p>
              Information on this website regarding maritime regulations, flag state requirements, STCW endorsements,
              port state control, and industry standards is provided for general informational purposes only.
              Maritime law and conventions are subject to revision by IMO, flag administrations, and port state MoUs.
              You are advised to verify all regulatory requirements with the relevant competent authority before
              taking operational decisions.
            </p>
          </Section>

          <Section number="8" title="Governing Law & Jurisdiction">
            <p>
              These Terms &amp; Conditions are governed by and construed in accordance with the laws of{" "}
              <strong>India</strong>. Any dispute arising from these terms or your use of this website shall be subject
              to the exclusive jurisdiction of the courts located in <strong>Mumbai, Maharashtra, India</strong>.
            </p>
            <p>
              For international commercial disputes arising from Crew Management Agreements, the governing law and
              arbitration seat shall be as specified in the applicable bilateral agreement, which may reference English
              law and London arbitration under LMAA rules.
            </p>
          </Section>

          <Section number="9" title="Changes to These Terms">
            <p>
              We reserve the right to update these Terms &amp; Conditions at any time. Material changes will be
              announced by updating the &ldquo;Last Updated&rdquo; date at the top of this document. Continued use of
              the website after such changes constitutes acceptance of the revised terms.
            </p>
          </Section>

          <div className="pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 mb-4">Questions about these terms? We&apos;re happy to clarify.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#063B75] text-white text-sm font-bold hover:bg-[#075DA8] transition-colors">
              Contact Us
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
