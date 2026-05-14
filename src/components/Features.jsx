import { motion } from "framer-motion";
import {
  BarChart3,
  CheckCircle2,
  PlugZap,
  ShieldCheck,
  UsersRound,
  Zap,
} from "lucide-react";
import { features } from "../data/features.js";
import Container from "./Container.jsx";
import SectionHeader from "./SectionHeader.jsx";

const icons = {
  CheckCircle2,
  Zap,
  UsersRound,
  BarChart3,
  ShieldCheck,
  PlugZap,
};

function Features() {
  return (
    <section id="features" className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeader
          badge="Features"
          title="Everything your team needs to move faster"
          description="Bring tasks, automation, collaboration, analytics, storage, and integrations into one focused workspace."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = icons[feature.icon] ?? CheckCircle2;

            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-100 hover:shadow-xl hover:shadow-slate-200/70"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Icon aria-hidden="true" size={22} />
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-950">{feature.title}</h3>
                <p className="mt-3 text-base leading-7 text-slate-600">{feature.description}</p>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Features;
