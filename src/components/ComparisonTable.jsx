import { Check, Minus, X } from "lucide-react";
import { comparisonRows } from "../data/comparison.js";
import Container from "./Container.jsx";
import SectionHeader from "./SectionHeader.jsx";

function Status({ value, highlight = false }) {
  const normalized = value.toLowerCase();
  const isPositive = normalized === "yes" || normalized === "advanced" || value.includes("+");
  const isNegative = normalized === "no";
  const Icon = isNegative ? X : isPositive ? Check : Minus;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold ${
        highlight
          ? "bg-brand-600 text-white"
          : isNegative
            ? "bg-rose-50 text-rose-700"
            : "bg-slate-100 text-slate-700"
      }`}
    >
      <Icon aria-hidden="true" size={15} />
      {value}
    </span>
  );
}

function ComparisonTable() {
  return (
    <section id="compare" className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeader
          badge="Compare"
          title="A focused workspace without the usual tradeoffs"
          description="FlowPilot combines automation, collaboration, analytics, integrations, and support in a simple SaaS experience."
        />

        <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-6 py-5 text-sm font-bold uppercase tracking-[0.14em] text-slate-500">
                    Feature
                  </th>
                  <th className="bg-brand-50 px-6 py-5 text-sm font-bold uppercase tracking-[0.14em] text-brand-700">
                    FlowPilot
                  </th>
                  <th className="px-6 py-5 text-sm font-bold uppercase tracking-[0.14em] text-slate-500">
                    Competitor A
                  </th>
                  <th className="px-6 py-5 text-sm font-bold uppercase tracking-[0.14em] text-slate-500">
                    Competitor B
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="transition hover:bg-slate-50">
                    <td className="px-6 py-5 text-base font-bold text-slate-900">{row.feature}</td>
                    <td className="bg-brand-50/60 px-6 py-5">
                      <Status value={row.flowpilot} highlight />
                    </td>
                    <td className="px-6 py-5">
                      <Status value={row.competitorA} />
                    </td>
                    <td className="px-6 py-5">
                      <Status value={row.competitorB} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ComparisonTable;
