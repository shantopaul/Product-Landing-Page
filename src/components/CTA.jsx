import { ArrowRight } from "lucide-react";
import Container from "./Container.jsx";

function CTA() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <div className="rounded-3xl bg-brand-600 px-6 py-14 text-center text-white shadow-soft sm:px-10">
          <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
            Ready to simplify your team workflow?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-brand-50">
            Start your free trial today and experience a faster, smarter way to manage projects.
          </p>
          <a
            href="#signup"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-700 transition hover:bg-brand-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-600"
          >
            Start Free Trial
            <ArrowRight aria-hidden="true" size={18} />
          </a>
        </div>
      </Container>
    </section>
  );
}

export default CTA;
