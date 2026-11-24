import { COMPANY } from "@/data/company";

export default function StatsBanner() {
  return (
    <section className="bg-[#EAF5FC] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
          {COMPANY.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span className="font-heading font-extrabold text-4xl sm:text-5xl text-[#E8A83E] leading-none">
                {stat.value}
              </span>
              <span className="font-sans font-semibold text-sm text-[#063B75] mt-1 uppercase tracking-wide">
                {stat.label}
              </span>
              <span className="font-sans text-xs text-slate-500 leading-snug max-w-[140px]">
                {stat.desc}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
