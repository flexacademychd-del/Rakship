import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Disclaimer & Vigilance Advisory | RAK Ship Management",
  description:
    "Official legal disclaimer and seafarer vigilance notice from RAK Ship Management Pvt. Ltd. — general information only, MLC 2006 zero-fee commitment, and fraud advisory.",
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

export default function DisclaimerPage() {
  return (
    <div className="pt-28 pb-16 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-md space-y-6">

          {/* Header */}
          <div className="space-y-2 pb-6 border-b border-slate-100">
            <p className="text-xs font-mono text-amber-700 font-bold uppercase tracking-widest">Legal Document</p>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Legal Disclaimer &amp; Vigilance Advisory
            </h1>
            <p className="text-xs text-slate-400 font-mono">
              Effective Date: January 1, 2025 &nbsp;•&nbsp; Last Updated: November 2026 &nbsp;•&nbsp; RAK Ship Management Pvt. Ltd.
            </p>
            <p className="text-sm text-slate-600 leading-7 pt-2">
              This disclaimer governs your use of <strong>{COMPANY.domain}</strong> and all services, materials, and
              content provided by <strong>{COMPANY.name}</strong>. By accessing this website, you acknowledge that
              you have read, understood, and agreed to be bound by this disclaimer.
            </p>
          </div>

          {/* Fraud Alert Banner */}
          <div className="rounded-2xl bg-rose-50 border border-rose-300 p-6 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚠️</span>
              <h3 className="font-bold text-base text-rose-800 uppercase tracking-wider">
                Urgent Vigilance Notice — Fraudulent Recruitment Advisory
              </h3>
            </div>
            <p className="text-sm text-rose-800 leading-7">
              It has come to our attention that unscrupulous agents and fraudulent intermediaries periodically
              impersonate legitimate ship management companies to solicit money from seafarers for fake job offers,
              joining letters, visa processing, or medical clearances.
            </p>
            <div className="bg-white rounded-xl border border-rose-200 p-4 space-y-2 text-sm text-rose-900">
              <p className="font-bold">RAK Ship Management Pvt. Ltd. NEVER:</p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-rose-700">
                <li>Charges any fee from seafarers for registration, placement, documentation, or joining — in any form.</li>
                <li>Appoints external touts, cash collectors, unauthorized sub-agents, or freelance recruiters who collect money.</li>
                <li>Communicates job offers via personal WhatsApp numbers, unofficial Gmail accounts, or unverified social media pages.</li>
              </ul>
              <p className="font-bold mt-2">Our official communication channels are exclusively:</p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-rose-700">
                <li>Email addresses ending in <strong>@{COMPANY.domain}</strong></li>
                <li>This official website: <strong>{COMPANY.domain}</strong></li>
                <li>Our registered office address</li>
              </ul>
            </div>
            <p className="text-xs text-rose-700 font-semibold">
              If you have been approached by anyone soliciting money in our name, please contact us immediately at{" "}
              <a href={`mailto:${COMPANY.emails.general}`} className="underline font-mono">{COMPANY.emails.general}</a>{" "}
              and report the incident to your nearest DG Shipping or maritime authority office.
            </p>
          </div>

          <Section number="1" title="General Information Only">
            <p>
              The information contained on this website is provided for <strong>general informational purposes only</strong>
              concerning our maritime crewing, technical management, offshore supply, and ship management services.
              It does not constitute professional maritime, legal, medical, or financial advice.
            </p>
            <p>
              While <strong>{COMPANY.name}</strong> endeavors to keep all information accurate and current at the time
              of publication, we make no representations or warranties — express or implied — as to the completeness,
              accuracy, reliability, suitability, or availability of the information, services, or related content.
              Any reliance you place on such information is strictly at your own risk.
            </p>
          </Section>

          <Section number="2" title="No Employment Guarantee">
            <p>
              Submission of a seafarer profile, CV, certificate copies, or application via this website, email,
              or any other channel does not constitute an offer of employment or any guarantee of placement.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li>All candidate profiles are reviewed by our crewing team against active vessel vacancies. The availability of positions varies based on fleet requirements of our shipowner clients.</li>
              <li>Shortlisting and final selection decisions are made jointly by our crewing desk and the shipowner or master, and are based on verified qualifications, medical fitness, and vessel-specific requirements.</li>
              <li>Receipt of any communication from our office acknowledging your application does not create any contractual right to employment or compensation.</li>
              <li>An employment relationship with a seafarer is established exclusively through the execution of a valid <strong>Seafarer Employment Agreement (SEA)</strong> in accordance with MLC 2006.</li>
            </ul>
          </Section>

          <Section number="3" title="Maritime Regulations — Verify with Competent Authorities">
            <p>
              Maritime law, international conventions, flag state regulations, port state control requirements,
              classification society rules, and certificate validity requirements are subject to continuous revision
              by the International Maritime Organization (IMO), flag administrations, MoU port state control
              committees, and other sovereign bodies.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li>Information on this website regarding STCW 2010 Manila Amendments endorsements, MLC 2006 requirements, SOLAS regulations, MARPOL annexes, ISM Code, ISPS Code, or any other convention should be treated as a general guide only.</li>
              <li>Before taking any operational decision affecting vessel safety, crew deployment, flag state compliance, or port entry, always verify current requirements directly with the relevant flag state administration, your P&amp;I Club, class society, or other competent authority.</li>
              <li>We expressly disclaim any liability for decisions made in reliance on regulatory information published on this website.</li>
            </ul>
          </Section>

          <Section number="4" title="MLC 2006 Regulation 1.4 — Zero-Fee Commitment">
            <p>
              <strong>{COMPANY.name}</strong> operates in full compliance with the Maritime Labour Convention 2006
              (MLC 2006), Regulation 1.4 and Standard A1.4, which prohibit seafarer recruitment agencies from
              charging fees or other charges for recruitment services to seafarers.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li>This zero-fee commitment applies unconditionally to all ranks, nationalities, vessel types, and trade routes.</li>
              <li>It is not subject to any exception, waiver, or override by any employee, representative, or agent of our company.</li>
              <li>Seafarers who have been asked to pay fees by any person claiming association with our company should report this to our Compliance Officer and to the relevant national maritime administration immediately.</li>
              <li>We actively cooperate with DG Shipping and other maritime authorities to identify and prosecute fraudulent recruitment operators.</li>
            </ul>
          </Section>

          <Section number="5" title="Intellectual Property">
            <p>
              All trademarks, service marks, logos, corporate names, vessel photographs, proprietary data, and
              design elements displayed on this website are the registered or common-law intellectual property of{" "}
              <strong>{COMPANY.name}</strong> or are used under license from their respective owners.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li>Unauthorized reproduction, modification, distribution, or public display of any content is prohibited under applicable copyright and intellectual property law.</li>
              <li>Third-party certification marks (MLC, ISM, ISPS, ISO) referenced on this site belong to their respective issuing organizations.</li>
              <li>Use of our name, logo, or branding to impersonate or misrepresent our services constitutes fraud and will be prosecuted to the fullest extent of the law.</li>
            </ul>
          </Section>

          <Section number="6" title="External Links">
            <p>
              This website may contain links to external websites, government portals, and maritime authority pages
              for reference purposes. We do not control the content of linked external sites and are not responsible
              for their accuracy, security, or compliance with applicable laws. The inclusion of any external link
              does not imply endorsement of the linked site or its operators.
            </p>
          </Section>

          <Section number="7" title="Limitation of Liability">
            <p>
              To the fullest extent permitted by applicable law, <strong>{COMPANY.name}</strong> shall not be liable
              for any direct, indirect, incidental, consequential, special, or exemplary damages arising from:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li>Your use of or inability to use this website or its content.</li>
              <li>Any reliance placed on information published on this website.</li>
              <li>Unauthorized access to or alteration of your information transmitted to this site.</li>
              <li>Any fraudulent acts committed by third parties impersonating our company.</li>
            </ul>
          </Section>

          <div className="pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 mb-4">Questions or concerns about our legal commitments? We&apos;re here to help.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#063B75] text-white text-sm font-bold hover:bg-[#075DA8] transition-colors">
              Contact Our Compliance Team
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
