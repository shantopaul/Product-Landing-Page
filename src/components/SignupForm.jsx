import { motion } from "framer-motion";
import { MailCheck } from "lucide-react";
import { useState } from "react";
import { isValidEmail } from "../utils/validation.js";
import Container from "./Container.jsx";

function SignupForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid business email.");
      return;
    }

    setError("");
    setSuccess("Success. Your free trial request is ready.");
    setEmail("");
  };

  return (
    <section id="signup" className="bg-slate-950 py-20 sm:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="grid gap-8 rounded-3xl border border-white/10 bg-white/[0.06] p-6 text-white shadow-soft backdrop-blur sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10"
        >
          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-100 text-teal-700">
              <MailCheck aria-hidden="true" size={22} />
            </div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-mint-100">
              Free trial
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Start your free trial today
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              Join thousands of teams using FlowPilot to manage work faster and smarter.
            </p>
          </div>

          <form className="self-center" onSubmit={handleSubmit} noValidate>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                  setSuccess("");
                }}
                placeholder="Enter your email address"
                className="min-h-12 flex-1 rounded-full border border-white/15 bg-white px-5 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-mint-500 focus:ring-4 focus:ring-mint-500/20"
                aria-describedby={error ? "signup-error" : success ? "signup-success" : undefined}
              />
              <button
                type="submit"
                className="min-h-12 rounded-full bg-mint-500 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-mint-100 focus:outline-none focus:ring-2 focus:ring-mint-100 focus:ring-offset-2 focus:ring-offset-slate-950"
              >
                Get Started Free
              </button>
            </div>
            {error ? (
              <p id="signup-error" className="mt-3 text-sm font-semibold text-rose-200">
                {error}
              </p>
            ) : null}
            {success ? (
              <p id="signup-success" className="mt-3 text-sm font-semibold text-mint-100">
                {success}
              </p>
            ) : null}
          </form>
        </motion.div>
      </Container>
    </section>
  );
}

export default SignupForm;
