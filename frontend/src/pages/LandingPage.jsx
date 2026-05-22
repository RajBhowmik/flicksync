import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer, splitChars, cardHover, buttonHover } from "../lib/motion-presets";

import Navbar from "../components/Navbar";
import CursorTrail from "../components/CursorTrail";
import MoodBackground from "../components/MoodBackground";
import Hero3D from "../components/Hero3D";
import MoodMatchDemo from "../components/MoodMatchDemo";

import ShimmerButton from "../components/effects/ShimmerButton";
import Marquee from "../components/effects/Marquee";
import BorderBeam from "../components/effects/BorderBeam";
import NumberTicker from "../components/effects/NumberTicker";

import Reveal from "../components/Reveal";
import StatCounter from "../components/StatCounter";
import MagneticCard from "../components/MagneticCard";
import Eyebrow from "../components/Eyebrow";
import DisplayHeading from "../components/DisplayHeading";
import SplitText from "../components/SplitText";
import PullQuote from "../components/PullQuote";
import SpotlightCard from "../components/SpotlightCard";
import MarqueeBand from "../components/MarqueeBand";
import PricingTier from "../components/PricingTier";
import TestimonialCard from "../components/TestimonialCard";
import FAQRow from "../components/FAQRow";

const preHeroQuotes = [
  "Used by 12,000 movie lovers",
  "Replaces 4 apps for finding what to watch",
  "\"Finally, no more scrolling for 30 minutes\" — Jamie R.",
  "4.8★ average on the App Store",
  "\"My group picks movies in 2 minutes now\" — Alex T.",
  "Over 50,000 movies cataloged",
  "\"The MoodMatch feature is brilliant\" — Sam K.",
  "Works across Netflix, Hulu, Disney+, and more",
];

const features = [
  {
    icon: "mynaui:sparkles-solid",
    title: "MoodMatch",
    desc: "Tell us how you're feeling. We'll find the movie that fits — whether it's a cozy night in or a group hang.",
  },
  {
    icon: "mynaui:users-group-solid",
    title: "WatchParty Sync",
    desc: "Invite friends, vote on picks, and land on something everyone actually wants to watch. No more debates.",
  },
  {
    icon: "mynaui:chart-bar-solid",
    title: "Plot Radar",
    desc: "See a visual breakdown of any movie — action, drama, comedy, romance, thriller, sci-fi — before you commit.",
  },
];

const stats = [
  { value: 12847, suffix: "+", label: "Movies discovered" },
  { value: 4200, suffix: "+", label: "Watch parties hosted" },
  { value: 98, suffix: "%", label: "Found something to watch" },
  { value: 2, suffix: "min", label: "Average pick time" },
];

const testimonials = [
  {
    quote: "We used to spend longer choosing a movie than watching one. Flicksync changed that overnight.",
    name: "Jordan Lee",
    role: "Film club organizer",
    avatar: "https://api.dicebear.com/7.x/fun-emoji/svg?seed=Jordan Lee",
  },
  {
    quote: "The TastePrint feature showed me patterns in my watching I never noticed. It's like a mirror for your movie taste.",
    name: "Priya Sharma",
    role: "Indie film enthusiast",
    avatar: "https://api.dicebear.com/7.x/fun-emoji/svg?seed=Priya Sharma",
  },
  {
    quote: "MoodMatch nailed it on the first try. I said 'cozy and a little sad' and it suggested Amelie. Spot on.",
    name: "Marcus Chen",
    role: "Weekend binge-watcher",
    avatar: "https://api.dicebear.com/7.x/fun-emoji/svg?seed=Marcus Chen",
  },
];

const faqs = [
  {
    question: "How does MoodMatch know what to recommend?",
    answer: "MoodMatch uses AI to understand your mood, the occasion, and how many people are watching. It considers your TastePrint and cross-references it with thousands of movies to find the right fit.",
  },
  {
    question: "Can I use Flicksync with friends who don't have an account?",
    answer: "Yes — share a WatchParty link and anyone can join to vote. They'll need to sign up if they want to save their TastePrint, though.",
  },
  {
    question: "Which streaming platforms do you support?",
    answer: "We track availability across Netflix, Hulu, Disney+, HBO Max, Amazon Prime, Apple TV+, and Paramount+. We're adding more all the time.",
  },
  {
    question: "Is Flicksync free?",
    answer: "The core features — MoodMatch, movie search, and basic WatchParty — are completely free. Pro adds unlimited parties, advanced TastePrint analytics, and Scene Bookmarks.",
  },
  {
    question: "What's a Scene Bookmark?",
    answer: "It's a way to save specific moments in movies — a great line, a beautiful shot, a plot twist. Tag them, revisit them, share them with friends.",
  },
];

const logos = [
  { icon: "logos:netflix-icon", name: "Netflix" },
  { icon: "logos:hulu", name: "Hulu" },
  { icon: "simple-icons:disneyplus", name: "Disney+" },
  { icon: "simple-icons:hbo", name: "HBO" },
  { icon: "logos:amazon-icon", name: "Prime" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <CursorTrail />
      <Navbar />

      {/* Pre-hero Marquee */}
      <div className="py-3 overflow-hidden" style={{ borderBottom: "1px solid var(--hairline)" }}>
        <MarqueeBand
          variant="tight"
          items={preHeroQuotes}
          pauseOnHover
          className="text-sm font-medium"
          speed={60}
        />
      </div>

      {/* Hero Section */}
      <section className="aurora-bg noise relative overflow-hidden" style={{ minHeight: "70vh" }}>
        <MoodBackground />
        <div className="absolute inset-0 -z-10 pointer-events-none opacity-90">
          <Hero3D />
        </div>

        <motion.div
          className="relative z-10 max-w-4xl mx-auto text-center px-6 py-32"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp}>
            <span className="pill inline-flex items-center gap-2 text-sm font-semibold px-4 py-1.5 mb-6">
              <Icon icon="mynaui:sparkles-solid" className="w-4 h-4" style={{ color: "var(--brand)" }} />
              Your movie night, sorted
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-gradient text-6xl md:text-7xl font-extrabold leading-tight tracking-tight"
          >
            <SplitText by="word" variants={splitChars}>
              Pick the right movie every time
            </SplitText>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg md:text-xl max-w-2xl mx-auto"
            style={{ color: "var(--text-2)" }}
          >
            Flicksync matches movies to your mood, your group, and your streaming services.
            No more endless scrolling — just press play.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex items-center justify-center gap-4">
            <ShimmerButton
              background="var(--brand)"
              shimmerColor="#ffffff"
              className="btn-primary text-base font-bold px-8 py-3"
              borderRadius="9999px"
            >
              <a href="/register" className="text-white">Get started →</a>
            </ShimmerButton>
          </motion.div>
        </motion.div>
      </section>

      {/* Trusted By Logos */}
      <Reveal as="section" className="py-12 scroll-fade-in">
        <p className="text-center text-sm font-medium mb-6" style={{ color: "var(--text-2)" }}>
          Works with your favorite platforms
        </p>
        <Marquee pauseOnHover>
          {logos.map((l) => (
            <span
              key={l.name}
              className="flex items-center gap-2 mx-8"
              style={{ color: "var(--text-2)" }}
            >
              <Icon icon={l.icon} className="w-8 h-8" />
              <span className="text-sm font-semibold">{l.name}</span>
            </span>
          ))}
        </Marquee>
      </Reveal>

      {/* Features */}
      <Reveal as="section" className="py-24 px-6 scroll-fade-in">
        <div className="max-w-5xl mx-auto text-center">
          <Eyebrow accent>FEATURES</Eyebrow>
          <DisplayHeading level={2} accent="last">
            Built for the way you watch
          </DisplayHeading>
        </div>
        <motion.div
          className="mt-16 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-15%" }}
        >
          {features.map((f, i) => (
            <motion.div key={f.title} variants={fadeUp} style={{ animationDelay: `${i * 0.08}s` }}>
              <MagneticCard className="card p-8 rounded-3xl h-full">
                <motion.div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: "var(--brand-soft)" }}
                  whileHover={{ scaleX: 1.15, scaleY: 0.92 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Icon icon={f.icon} className="w-7 h-7" style={{ color: "var(--brand)" }} />
                </motion.div>
                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--text-1)" }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>{f.desc}</p>
              </MagneticCard>
            </motion.div>
          ))}
        </motion.div>
      </Reveal>

      {/* MoodMatch Demo — Wildcard Section */}
      <MoodMatchDemo />

      {/* Stats */}
      <Reveal as="section" className="py-24 px-6 scroll-fade-in">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={s.label} className="text-center scroll-scale-in" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="flex items-baseline justify-center gap-1">
                <StatCounter
                  value={s.value}
                  suffix={s.suffix}
                  className="text-5xl font-extrabold text-gradient"
                  delay={i * 0.15}
                />
              </div>
              <p className="mt-2 text-sm font-medium" style={{ color: "var(--text-2)" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Pricing */}
      <Reveal as="section" className="py-24 px-6 scroll-fade-in">
        <div className="max-w-4xl mx-auto text-center">
          <Eyebrow accent>PRICING</Eyebrow>
          <DisplayHeading level={2} accent="last">
            Simple plans, no surprises
          </DisplayHeading>
        </div>
        <div className="mt-16 max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <PricingTier
            variant="minimal"
            name="Free"
            price="$0"
            period="/forever"
            description="Everything you need for casual movie nights."
            features={[
              "MoodMatch — 5 per day",
              "Basic WatchParty (up to 4 friends)",
              "Movie search and streaming info",
              "Plot Radar for any movie",
            ]}
            cta={<a href="/register" className="btn-secondary w-full inline-block text-center py-3 rounded-full font-bold">Start free</a>}
          />
          <div className="relative">
            <BorderBeam duration={14} colorFrom="var(--brand)" colorTo="var(--accent)" />
            <PricingTier
              variant="minimal"
              name="Pro"
              price="$8"
              period="/month"
              description="For the serious movie lover and social planner."
              featured
              badge="Most Popular"
              features={[
                "Unlimited MoodMatch",
                "WatchParty — unlimited members",
                "TastePrint deep analytics",
                "Scene Bookmarks with tags",
                "Priority AI recommendations",
                "Early access to new features",
              ]}
              cta={<a href="/register" className="btn-primary w-full inline-block text-center py-3 rounded-full font-bold text-white">Go Pro →</a>}
            />
          </div>
        </div>
      </Reveal>

      {/* Pull Quote */}
      <Reveal as="section" className="py-20 px-6 scroll-blur-in">
        <div className="max-w-3xl mx-auto">
          <PullQuote attribution="The Verge" bleed>
            Flicksync is the first app that actually understands movie night isn't just about movies — it's about the people, the mood, and the moment.
          </PullQuote>
        </div>
      </Reveal>

      {/* Testimonials */}
      <Reveal as="section" className="py-24 px-6 scroll-fade-in">
        <div className="max-w-5xl mx-auto text-center mb-16">
          <Eyebrow accent>WHAT PEOPLE SAY</Eyebrow>
          <DisplayHeading level={2} accent="last">
            Loved by movie people
          </DisplayHeading>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <MagneticCard key={t.name} className="scroll-fade-in" style={{ animationDelay: `${i * 0.08}s` }}>
              <TestimonialCard
                variant="card"
                quote={t.quote}
                name={t.name}
                role={t.role}
                avatar={t.avatar}
              />
            </MagneticCard>
          ))}
        </div>
      </Reveal>

      {/* FAQ */}
      <Reveal as="section" className="py-24 px-6 scroll-fade-in">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <Eyebrow accent>FAQ</Eyebrow>
            <DisplayHeading level={2} accent="last">
              Got questions?
            </DisplayHeading>
          </div>
          <div className="divide-y divide-[color:var(--hairline)]">
            {faqs.map((f, i) => (
              <FAQRow key={i} question={f.question} answer={f.answer} />
            ))}
          </div>
        </div>
      </Reveal>

      {/* Final CTA */}
      <Reveal as="section" className="py-24 px-6 scroll-scale-in">
        <div
          className="max-w-4xl mx-auto rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, var(--brand-soft), var(--accent-soft))" }}
        >
          <DisplayHeading level={2} className="mb-4">
            Your next movie night starts here
          </DisplayHeading>
          <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: "var(--text-2)" }}>
            Join thousands of people who stopped scrolling and started watching.
          </p>
          <ShimmerButton
            background="var(--brand)"
            shimmerColor="#ffffff"
            className="btn-primary text-lg font-bold px-10 py-4 pulse-glow"
            borderRadius="9999px"
          >
            <a href="/register" className="text-white">Get started for free →</a>
          </ShimmerButton>
        </div>
      </Reveal>

      {/* Footer */}
      <footer className="glass py-12 px-6" style={{ borderTop: "1px solid var(--hairline)" }}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Icon icon="mynaui:sparkles-solid" className="w-6 h-6" style={{ color: "var(--brand)" }} />
            <span className="text-lg font-bold" style={{ color: "var(--text-1)" }}>Flicksync</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm" style={{ color: "var(--text-2)" }}>Privacy</a>
            <a href="#" className="text-sm" style={{ color: "var(--text-2)" }}>Terms</a>
            <a href="#" className="text-sm" style={{ color: "var(--text-2)" }}>Support</a>
          </div>
          <p className="text-xs" style={{ color: "var(--text-2)" }}>
            © 2024 Flicksync. Made with care.
          </p>
        </div>
      </footer>
    </div>
  );
}