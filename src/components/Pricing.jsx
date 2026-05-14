import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { pricingPlans } from "../data/pricing.js";
import Container from "./Container.jsx";
import SectionHeader from "./SectionHeader.jsx";

function Pricing() {
  return (
    <section id="pricing" className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <SectionHeader
          badge="Pricing"
          title="Simple plans for every stage of growth"
          description="Start small, scale with your team, and upgrade when your workflow needs more automation, storage, and support."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
              className={`relative flex flex-col rounded-3xl border p-6 shadow-sm ${
                plan.popular
                  ? "border-brand-600 bg-slate-950 text-white shadow-soft"
                  : "border-slate-200 bg-white text-slate-950"
              }`}
            >
              {plan.popular ? (
                <span className="absolute right-6 top-6 rounded-full bg-mint-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-teal-800">
                  Most Popular
                </span>
              ) : null}
              <h3 className="text-2xl font-bold">{plan.name}</h3>
              <p className={`mt-3 leading-7 ${plan.popular ? "text-slate-300" : "text-slate-600"}`}>
                {plan.description}
              </p>
              <div className="mt-6 flex items-end gap-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period ? (
                  <span className={plan.popular ? "pb-1 text-slate-300" : "pb-1 text-slate-500"}>
                    {plan.period}
                  </span>
                ) : null}
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm font-semibold">
                    <CheckCircle2
                      aria-hidden="true"
                      className={plan.popular ? "text-mint-500" : "text-brand-600"}
                      size={18}
                    />
                    <span className={plan.popular ? "text-slate-200" : "text-slate-700"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={plan.name === "Enterprise" ? "#footer" : "#signup"}
                className={`mt-8 inline-flex justify-center rounded-full px-5 py-3 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-brand-600 focus:ring-offset-2 ${
                  plan.popular
                    ? "bg-white text-slate-950 hover:bg-slate-100"
                    : "bg-brand-600 text-white hover:bg-brand-700"
                }`}
              >
                {plan.buttonText}
              </a>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Pricing;
