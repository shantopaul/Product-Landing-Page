import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import Container from "./Container.jsx";
import ProductMockup from "./ProductMockup.jsx";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_top_left,#dbeafe_0,#ffffff_32%,#f8fafc_100%)] pt-28 sm:pt-32"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-brand-50 to-transparent" />
      <Container className="grid min-h-[calc(100vh-4rem)] items-center gap-12 pb-16 lg:grid-cols-[0.9fr_1.1fr] lg:pb-20">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.12 }}
          className="max-w-2xl"
        >
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-4 py-2 text-sm font-bold text-brand-700 shadow-sm"
          >
            <Sparkles aria-hidden="true" size={16} />
            New: AI-powered workflow automation for modern teams
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-6 text-4xl font-bold leading-[1.08] text-slate-950 sm:text-5xl lg:text-6xl"
          >
            One dashboard to manage your team, projects, and productivity.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg leading-8 text-slate-600"
          >
            FlowPilot helps growing teams organize tasks, automate workflows,
            track progress, and collaborate faster from one clean workspace.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#signup"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-brand-600/20 transition hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:ring-offset-2"
            >
              Start Free Trial
              <ArrowRight aria-hidden="true" size={18} />
            </a>
            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:ring-offset-2"
            >
              <PlayCircle aria-hidden="true" size={18} />
              Watch Demo
            </a>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-500"
          >
            <span>No credit card required</span>
            <span>Cancel anytime</span>
            <span>Setup in minutes</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ProductMockup />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

export default Hero;
