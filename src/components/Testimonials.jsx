import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { testimonials } from "../data/testimonials.js";
import Container from "./Container.jsx";
import SectionHeader from "./SectionHeader.jsx";

function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeader
          badge="Testimonials"
          title="Trusted by teams that need calmer project control"
          description="FlowPilot gives founders, product managers, and agencies one place to manage the moving pieces."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
                  {testimonial.avatar}
                </div>
                <Quote aria-hidden="true" className="text-brand-100" size={34} />
              </div>
              <div className="mb-4 flex gap-1 text-amber-400" aria-label="Five star review">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} aria-hidden="true" size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-base leading-8 text-slate-700">"{testimonial.review}"</p>
              <div className="mt-6">
                <h3 className="font-bold text-slate-950">{testimonial.name}</h3>
                <p className="mt-1 text-sm font-semibold text-slate-500">{testimonial.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Testimonials;
