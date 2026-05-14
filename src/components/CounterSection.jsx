import { motion } from "framer-motion";
import { stats } from "../data/stats.js";
import useCounter from "../hooks/useCounter.js";
import Container from "./Container.jsx";

function StatCard({ stat, index }) {
  const count = useCounter(stat.value, 1600);
  const displayValue = stat.staticValue ?? `${count.toLocaleString()}${stat.suffix}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
      className="rounded-2xl border border-white/10 bg-white/10 p-6 text-center backdrop-blur"
    >
      <div className="text-3xl font-bold text-white sm:text-4xl">{displayValue}</div>
      <p className="mt-2 text-sm font-semibold text-slate-300">{stat.label}</p>
    </motion.div>
  );
}

function CounterSection() {
  return (
    <section className="bg-slate-950 py-16 sm:py-20" aria-label="FlowPilot performance statistics">
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default CounterSection;
