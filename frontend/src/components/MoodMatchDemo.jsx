import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";
import DisplayHeading from "./DisplayHeading";

const moods = [
  { label: "Cozy", icon: "mynaui:heart-solid", color: "var(--accent)" },
  { label: "Thrilled", icon: "mynaui:rocket-solid", color: "var(--brand)" },
  { label: "Thoughtful", icon: "mynaui:sparkles-solid", color: "#f59e0b" },
  { label: "Silly", icon: "mynaui:smile-solid", color: "#10b981" },
  { label: "Adventurous", icon: "mynaui:compass-solid", color: "#3b82f6" },
  { label: "Romantic", icon: "mynaui:heart-waves-solid", color: "#ec4899" },
];

const mockResults = {
  Cozy: ["When Harry Met Sally", "Amelie", "The Grand Budapest Hotel"],
  Thrilled: ["Mad Max: Fury Road", "Inception", "The Dark Knight"],
  Thoughtful: ["Eternal Sunshine", "Arrival", "Her"],
  Silly: ["The Grand Budapest Hotel", "Superbad", "Airplane!"],
  Adventurous: ["Indiana Jones", "The Lord of the Rings", "Jurassic Park"],
  Romantic: ["Before Sunrise", "Pride & Prejudice", "La La Land"],
};

export default function MoodMatchDemo() {
  const [selected, setSelected] = useState(null);

  return (
    <Reveal as="section" className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <Eyebrow icon={<Icon icon="mynaui:sparkles-solid" className="w-4 h-4" />} accent>
          MOODMATCH
        </Eyebrow>
        <DisplayHeading level={2} accent="last">
          How are you feeling right now?
        </DisplayHeading>
        <p className="mt-4 text-lg" style={{ color: "var(--text-2)" }}>
          Tap a mood and watch the picks appear. That's the whole idea — you tell us how you feel, we handle the rest.
        </p>

        <motion.div
          className="mt-12 flex flex-wrap justify-center gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-15%" }}
        >
          {moods.map((m) => (
            <motion.button
              key={m.label}
              variants={fadeUp}
              onClick={() => setSelected(m.label)}
              className="card flex items-center gap-3 px-6 py-4 rounded-3xl cursor-pointer"
              whileTap={{ scale: 0.95, y: 2 }}
              style={{
                border: selected === m.label ? `2px solid ${m.color}` : "2px solid transparent",
                background: selected === m.label ? "var(--brand-tint)" : "var(--surface)",
              }}
            >
              <span
                className="flex items-center justify-center w-10 h-10 rounded-full"
                style={{ background: m.color + "22" }}
              >
                <Icon icon={m.icon} className="w-5 h-5" style={{ color: m.color }} />
              </span>
              <span className="font-bold text-base" style={{ color: "var(--text-1)" }}>
                {m.label}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {selected && (
          <motion.div
            className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {mockResults[selected].map((title, i) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="card p-5 rounded-3xl text-center"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div
                  className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center"
                  style={{ background: "var(--brand-soft)" }}
                >
                  <Icon icon="mynaui:film-solid" className="w-6 h-6" style={{ color: "var(--brand)" }} />
                </div>
                <p className="font-bold text-sm" style={{ color: "var(--text-1)" }}>{title}</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-2)" }}>Perfect for {selected.toLowerCase()} nights</p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </Reveal>
  );
}