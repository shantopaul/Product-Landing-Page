import { motion } from "framer-motion";

function SectionHeader({ badge, title, description, align = "center" }) {
  const isLeft = align === "left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={isLeft ? "max-w-2xl" : "mx-auto max-w-3xl text-center"}
    >
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-600">{badge}</p>
      <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p>
      ) : null}
    </motion.div>
  );
}

export default SectionHeader;
