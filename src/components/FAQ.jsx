import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { faqs } from "../data/faqs.js";
import Container from "./Container.jsx";
import SectionHeader from "./SectionHeader.jsx";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeader
          badge="FAQ"
          title="Answers before your team starts"
          description="Clear responses to common product, billing, security, and integration questions."
        />

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white shadow-sm">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <div key={faq.question}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-bold text-slate-950 transition hover:bg-slate-50 sm:px-6"
                  onClick={() => setActiveIndex(isActive ? null : index)}
                  aria-expanded={isActive}
                  aria-controls={answerId}
                >
                  {faq.question}
                  <ChevronDown
                    aria-hidden="true"
                    className={`shrink-0 text-slate-500 transition ${isActive ? "rotate-180" : ""}`}
                    size={20}
                  />
                </button>
                {isActive ? (
                  <motion.div
                    id={answerId}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-base leading-7 text-slate-600 sm:px-6">
                      {faq.answer}
                    </p>
                  </motion.div>
                ) : null}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default FAQ;
