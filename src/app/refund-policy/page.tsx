import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Refund & Commercial Policy | RAK Ship Management",
  description:
    "Refund and commercial billing policy of RAK Ship Management Pvt. Ltd. — zero-fee seafarer commitment, shipowner replacement guarantees, and dispute resolution.",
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

export default function RefundPolicyPage() {
  return (
    <div className="pt-28 pb-16 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-md space-y-6">

          {/* Header */}
          <div className="space-y-2 pb-6 border-b border-slate-100">
            <p className="text-xs font-mono text-amber-700 font-bold uppercase tracking-widest">Legal Document</p>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Refund &amp; Commercial Policy
            </h1>
            <p className="text-xs text-slate-400 font-mono">
              Effective Date: January 1, 2025 &nbsp;•&nbsp; Last Updated: November 2026 &nbsp;•&nbsp; RAK Ship Management Pvt. Ltd.
            </p>
            <p className="text-sm text-slate-600 leading-7 pt-2">
              This policy outlines the commercial billing terms, refund provisions, and dispute resolution procedures
              applicable to both seafarer candidates and shipowner clients of <strong>{COMPANY.name}</strong>.
              It is designed to reflect our commitment to ethical maritime recruitment and transparent commercial practice.
            </p>
          </div>

          {/* Seafarer Zero-Fee Banner */}
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 space-y-2">
            <p className="text-xs font-mono font-bold text-emerald-800 uppercase tracking-widest">MLC 2006 — Regulation 1.4 Compliance</p>
            <h3 className="text-base font-bold text-emerald-900">
              Seafarers: Zero Fees — Zero Refund Applicable
            </h3>
            <p className="text-sm text-emerald-700 leading-6">
              <strong>{COMPANY.name}</strong> charges seafarers and candidates absolutely no fees at any stage —
              registration, documentation processing, visa guidance, placement, joining logistics, or any other
              service. Because seafarers pay <em>nothing</em>, no refund claim can arise. This zero-fee commitment
              is permanent, unconditional, and non-negotiable.
            </p>
          </div>

          <Section number="1" title="For Seafarers: No Fees, No Refunds Required">
            <p>
              Under the Maritime Labour Convention 2006 (MLC 2006 Regulation 1.4 and Standard A1.4), it is
              internationally prohibited for seafarer recruitment agencies to charge seafarers any form of placement,
              registration, or processing fee. We have adopted this standard as an absolute and binding principle.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li>No registration fee, documentation fee, or administration charge is levied on any seafarer or candidate at any stage.</li>
              <li>No joining cost, travel advance recovery, or medical test fee is charged to the seafarer (these are borne by the shipowner or our company as appropriate).</li>
              <li>Because no monetary consideration is ever collected from seafarers, there is no basis for any refund claim. Any fraudulent agent or individual claiming to collect fees on behalf of RAK Ship Management should be reported immediately.</li>
            </ul>
          </Section>

          <Section number="2" title="For Shipowners: Corporate Service Agreements & Billing">
            <p>
              Commercial relationships with shipowners, charterers, fleet managers, and offshore operators are
              governed by written agreements — typically a <strong>BIMCO CREWMAN Standard Crew Management Agreement</strong>
              or a customized bilateral Crew Supply Contract.
            </p>

            <div>
              <p className="font-semibold text-slate-700">A. Invoicing Terms</p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500 mt-1">
                <li>Monthly management fees and disbursement accounts are invoiced in accordance with the agreed billing cycle specified in the management agreement (typically monthly in arrears).</li>
                <li>Disbursement accounts (crew wages, travel, medical, documentation) are supported by itemized receipts and are submitted for reimbursement within 30 days of incurrence.</li>
                <li>Payment terms are <strong>net 30 days</strong> from invoice date unless otherwise agreed in writing.</li>
                <li>Late payments attract interest at the rate specified in the agreement or, where not specified, at the prevailing RBI base lending rate plus 2%.</li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-slate-700">B. Candidate Replacement Guarantee</p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500 mt-1">
                <li>If a placed officer or rating is rejected during SIRE 2.0, CDI, or charterer vetting, or demonstrably underperforms during the agreed probationary window, we will provide a qualified replacement with <strong>zero additional agency recruitment fee</strong>.</li>
                <li>The replacement guarantee applies within 90 days of the original joiner&apos;s embarkation date.</li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-slate-700">C. Unfulfilled Mobilizations</p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500 mt-1">
                <li>If an accepted seafarer fails to join prior to flight departure due to medical unfitness discovered at pre-employment medical examination (PEME), any operational disbursements already incurred for that candidate (documentation, visa fees) are credited against the cost of the immediate reliever.</li>
                <li>No management fee is charged for the period a vessel rank position remains unfilled due to our failure to supply, subject to agreed notice provisions.</li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-slate-700">D. Technical Management &amp; Procurement Billing</p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500 mt-1">
                <li>Purchases of marine spare parts, lubricants, and equipment are made against owner-approved purchase orders and are subject to manufacturer or OEM warranty terms.</li>
                <li>Return or refund of specialized or custom-fabricated machinery components is subject to OEM restocking and return policies and cannot be guaranteed by RAK Ship Management.</li>
                <li>Planned maintenance system (PMS) software licensing, class survey costs, and dry-docking expenses are invoiced at actual cost plus any agreed management fee markup as specified in the technical management agreement.</li>
              </ul>
            </div>
          </Section>

          <Section number="3" title="Dispute Resolution">
            <p>
              We are committed to resolving any billing or service disputes promptly and fairly.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-500">
              <li><strong>Step 1 — Informal resolution:</strong> Contact our accounts or operations team at <a href={`mailto:${COMPANY.emails.general}`} className="text-amber-700 font-mono font-bold hover:underline">{COMPANY.emails.general}</a> within 15 days of receiving the disputed invoice. We will respond within 10 business days.</li>
              <li><strong>Step 2 — Formal dispute notice:</strong> If informal resolution fails, submit a written dispute notice. Both parties will designate a senior representative to meet within 30 days.</li>
              <li><strong>Step 3 — Arbitration:</strong> Unresolved disputes are referred to arbitration in accordance with the dispute resolution clause of the governing management agreement. Where no such clause exists, arbitration shall be conducted under the Indian Arbitration and Conciliation Act 1996 at Mumbai.</li>
            </ul>
          </Section>

          <Section number="4" title="Amendments to This Policy">
            <p>
              This policy may be updated periodically to reflect changes in our commercial terms or applicable law.
              Material changes to terms governing active service agreements require prior written notice of 30 days.
              The &ldquo;Last Updated&rdquo; date at the top of this document reflects the most recent revision.
            </p>
          </Section>

          <div className="pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 mb-4">Questions about billing, disputes, or our zero-fee policy?</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#063B75] text-white text-sm font-bold hover:bg-[#075DA8] transition-colors">
              Contact Our Team
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
