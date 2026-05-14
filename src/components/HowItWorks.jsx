import { motion } from "framer-motion";
import { ArrowRight, Bot, LayoutDashboard, UserPlus } from "lucide-react";
import { steps } from "../data/steps.js";
import Container from "./Container.jsx";
import SectionHeader from "./SectionHeader.jsx";

const stepIcons = [LayoutDashboard, UserPlus, Bot];

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <SectionHeader
          badge="How it works"
          title="Launch a cleaner workflow in three simple steps"
          description="FlowPilot is designed for fast adoption, so teams can start organizing work without a long onboarding cycle."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = stepIcons[index] ?? LayoutDashboard;

            return (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white">
                    {step.number}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-100 text-teal-700">
                    <Icon aria-hidden="true" size={22} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-950">{step.title}</h3>
                <p className="mt-3 text-base leading-7 text-slate-600">{step.description}</p>
                {index < steps.length - 1 ? (
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute -right-5 top-1/2 hidden text-slate-300 lg:block"
                    size={28}
                  />
                ) : null}
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default HowItWorks;
