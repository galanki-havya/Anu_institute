import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { courses } from "@/data/courses";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    course: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const text = `Hi ANU, I'm ${form.name} (${form.phone}). I'm interested in ${
      form.course || "your courses"
    }.${form.message ? `\n${form.message}` : ""}`;

    window.open(
      `https://wa.me/918919273458?text=${encodeURIComponent(text)}`,
      "_blank"
    );

    setSent(true);
    setLoading(false);

    setTimeout(() => setSent(false), 3500);
  };

  const inputClass =
    "w-full px-4 py-3.5 rounded-xl border border-border bg-white/80 backdrop-blur focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all text-sm";

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative bg-white/70 backdrop-blur-xl border border-border/60 rounded-2xl p-6 md:p-8 shadow-lg space-y-5"
    >
      {/* subtle glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/5 to-transparent pointer-events-none" />

      <div className="relative z-10">
        <h3 className="font-display text-2xl font-bold text-navy heading-uppercase">
          Enquire Now
        </h3>

        <p className="text-sm text-muted-foreground mt-1">
          Fill the form and our admissions team will contact you shortly.
        </p>
      </div>

      {/* NAME + PHONE */}
      <div className="relative z-10 grid md:grid-cols-2 gap-4">
        <input
          required
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={inputClass}
        />

        <input
          required
          type="tel"
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className={inputClass}
        />
      </div>

      {/* COURSE */}
      <div className="relative z-10">
        <select
          value={form.course}
          onChange={(e) => setForm({ ...form, course: e.target.value })}
          className={inputClass}
        >
          <option value="">Select a Course</option>
          {courses.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name} — {c.branch}
            </option>
          ))}
        </select>
      </div>

      {/* MESSAGE */}
      <div className="relative z-10">
        <textarea
          rows={4}
          placeholder="Message (optional)"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* BUTTON */}
      <div className="relative z-10 pt-1">
        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 gradient-gold text-navy font-semibold px-6 py-3.5 rounded-full shadow-[var(--shadow-gold)] hover:scale-[1.02] active:scale-[0.99] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {sent ? (
            <>
              <CheckCircle2 size={18} />
              Sent — Opening WhatsApp
            </>
          ) : loading ? (
            "Processing..."
          ) : (
            <>
              <Send size={18} />
              Submit Enquiry
            </>
          )}
        </button>

        <p className="text-xs text-muted-foreground text-center mt-3">
          We usually respond within a few hours
        </p>
      </div>
    </motion.form>
  );
}
