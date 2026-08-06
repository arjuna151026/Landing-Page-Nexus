"use client";

import { useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Compass,
  HeartHandshake,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Target,
  Users,
  Youtube,
} from "lucide-react";
import {
  SiGit,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import type { Dictionary } from "@/lib/dictionary";

// Tech-stack bubbles floating around the hero — each mapped to its brand icon + color
const TECH_STACK_ICONS: Record<string, { Icon: React.ElementType; color: string }> = {
  "Next.js": { Icon: SiNextdotjs, color: "text-[#000000]" },
  Laravel: { Icon: SiLaravel, color: "text-[#FF2D20]" },
  React: { Icon: SiReact, color: "text-[#61DAFB]" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "text-[#38BDF8]" },
  MySQL: { Icon: SiMysql, color: "text-[#4479A1]" },
  Git: { Icon: SiGit, color: "text-[#F05032]" },
};

// Absolute positions for each bubble, arranged around the hero copy like satellites
const TECH_BUBBLE_POSITIONS = [
  "left-[6%] top-[16%]", // top-left
  "right-[6%] top-[18%]", // top-right
  "left-[2%] top-[48%]", // mid-left
  "right-[2%] top-[50%]", // mid-right
  "left-[10%] top-[78%]", // bottom-left
  "right-[9%] top-[80%]", // bottom-right
];

// Maps the icon keys stored in the dictionary JSON to actual lucide components,
// so content editors only ever touch the JSON file, never the UI code.
const VALUE_ICONS: Record<string, React.ElementType> = {
  compass: Compass,
  users: Users,
  target: Target,
  "heart-handshake": HeartHandshake,
};

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
};

interface HomeClientProps {
  dict: Dictionary;
  locale: string;
}

export default function HomeClient({ dict, locale }: HomeClientProps) {
  return (
    <>
      <SiteHeader nav={dict.nav} locale={locale} />
      <main id="top" className="overflow-x-hidden">
        <HeroSection hero={dict.hero} locale={locale} />
        <AboutSection about={dict.about} />
        <ProgramsSection programs={dict.programs} />
        <GallerySection gallery={dict.gallery} />
        <ContactSection contact={dict.contact} />
      </main>
      <SiteFooter dict={dict} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 2. HERO SECTION                                                     */
/* ------------------------------------------------------------------ */
function HeroSection({ hero, locale }: { hero: Dictionary["hero"]; locale: string }) {
  return (
    <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-aurora-hero px-6 pb-20 pt-32 sm:pt-40">
      {/* Ambient drifting glow shapes, echoing the "Focus" glass-button reference */}
      <div
        aria-hidden
        className="absolute -left-24 top-24 h-72 w-72 animate-drift rounded-full bg-primary-light/30 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -right-16 top-64 h-80 w-80 animate-drift rounded-full bg-accent/30 blur-3xl [animation-delay:2s]"
      />

      {/* Floating tech-stack bubbles — the tools this org actually builds with */}
      {hero.techStack.map((name: string, idx: number) => {
        const tech = TECH_STACK_ICONS[name];
        if (!tech) return null;
        const { Icon, color } = tech;
        return (
          <div
            key={name}
            className={`absolute z-10 hidden animate-float items-center justify-center rounded-full bg-white shadow-[0_16px_40px_-12px_rgba(10,11,30,0.5)] transition-transform duration-300 hover:-translate-y-1 hover:scale-110 lg:flex ${TECH_BUBBLE_POSITIONS[idx % TECH_BUBBLE_POSITIONS.length]} h-16 w-16`}
            style={{
              animationDelay: `${idx * 0.6}s`,
              animationDuration: `${5 + (idx % 3)}s`,
            }}
            title={name}
          >
            <Icon className={`h-7 w-7 ${color}`} aria-label={name} />
          </div>
        );
      })}

      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <span className="mb-6 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-white/80">
          {hero.eyebrow}
        </span>

        <h1 className="animate-fade-up text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
          {hero.headlinePrefix}{" "}
          <span className="bg-gradient-to-r from-[#5AA9FF] via-[#8B7CFF] to-[#B0E0E6] bg-clip-text text-transparent">
            {hero.headlineHighlight}
          </span>
        </h1>

        <p className="mt-6 max-w-xl animate-fade-up text-balance text-base leading-relaxed text-white/70 [animation-delay:100ms] sm:text-lg">
          {hero.subheadline}
        </p>

        <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:200ms] sm:flex-row">
          <Link
            href={`/${locale}/join`}
            className="group flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-glow transition-transform hover:-translate-y-0.5"
          >
            {hero.ctaPrimary}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href="#program"
            className="rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/15"
          >
            {hero.ctaSecondary}
          </a>
        </div>

        {/* Compact tech-stack row for tablet/mobile, where the floating bubbles are hidden */}
        <div className="mt-10 flex animate-fade-up flex-col items-center gap-3 [animation-delay:250ms] lg:hidden">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-white/40">
            {hero.techStackLabel}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {hero.techStack.map((name: string) => {
              const tech = TECH_STACK_ICONS[name];
              if (!tech) return null;
              const { Icon, color } = tech;
              return (
                <span
                  key={name}
                  title={name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-card"
                >
                  <Icon className={`h-4 w-4 ${color}`} aria-label={name} />
                </span>
              );
            })}
          </div>
        </div>

        {/* Floating glass stat card, styled after the reference "Glass Button" control */}
        <div className="glass-panel mt-10 grid w-full max-w-2xl animate-float grid-cols-2 gap-6 rounded-xl2 p-6 sm:grid-cols-4 sm:p-8">
          {hero.stats.map((stat: { value: string; label: string }) => (
            <div key={stat.label} className="text-left sm:text-center">
              <p className="text-2xl font-extrabold text-white sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-white/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. ABOUT SECTION — Profile, Vision, Mission, Values                 */
/* ------------------------------------------------------------------ */
function AboutSection({ about }: { about: Dictionary["about"] }) {
  return (
    <section id="tentang" className="bg-surface px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionEyebrow>{about.eyebrow}</SectionEyebrow>
        <h2 className="mt-3 max-w-2xl text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {about.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/60">
          {about.description}
        </p>

        {/* Vision & Mission */}
        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <div className="rounded-xl2 bg-primary p-8 text-white shadow-glow lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
              {about.vision.label}
            </p>
            <p className="mt-4 text-lg font-medium leading-relaxed">
              {about.vision.text}
            </p>
          </div>
          <div className="rounded-xl2 border border-ink/10 bg-white p-8 shadow-card lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink/40">
              {about.mission.label}
            </p>
            <ul className="mt-4 space-y-3">
              {about.mission.items.map((item: string, idx: number) => (
                <li key={idx} className="flex gap-3 text-sm leading-relaxed text-ink/70">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Values cards */}
        <h3 className="mt-16 text-lg font-bold text-ink">{about.valuesTitle}</h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((value: { icon: string; title: string; description: string }) => {
            const Icon = VALUE_ICONS[value.icon] ?? Compass;
            return (
              <div
                key={value.title}
                className="group rounded-2xl border border-ink/10 bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-glow"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <p className="mt-4 font-bold text-ink">{value.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. PROGRAMS / EVENTS SECTION                                        */
/* ------------------------------------------------------------------ */
function ProgramsSection({ programs }: { programs: Dictionary["programs"] }) {
  const categoryStyles: Record<string, string> = {
    Workshop: "bg-accent/10 text-accent",
    Kompetisi: "bg-primary/10 text-primary",
    Competition: "bg-primary/10 text-primary",
    Mentoring: "bg-emerald-500/10 text-emerald-600",
    Sosial: "bg-rose-500/10 text-rose-600",
    Social: "bg-rose-500/10 text-rose-600",
  };

  return (
    <section id="program" className="bg-surface-soft px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionEyebrow>{programs.eyebrow}</SectionEyebrow>
        <h2 className="mt-3 max-w-2xl text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {programs.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/60">
          {programs.description}
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.items.map(
            (item: {
              title: string;
              date: string;
              status: string;
              category: string;
              description: string;
            }) => (
              <article
                key={item.title}
                className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      categoryStyles[item.category] ?? "bg-ink/10 text-ink/60"
                    }`}
                  >
                    {item.category}
                  </span>
                  <span className="text-[11px] font-semibold text-accent">
                    {item.status}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-ink">{item.title}</h3>

                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-ink/40">
                  <Calendar className="h-3.5 w-3.5" />
                  {item.date}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/60">
                  {item.description}
                </p>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. GALLERY / SHOWCASE SECTION with interactive filter                */
/* ------------------------------------------------------------------ */
function GallerySection({ gallery }: { gallery: Dictionary["gallery"] }) {
  const [activeFilter, setActiveFilter] = useState<string>(gallery.filters[0]);

  const filteredItems = useMemo(() => {
    if (activeFilter === gallery.filters[0]) return gallery.items; // "Semua" / "All"
    return gallery.items.filter(
      (item: { category: string }) => item.category === activeFilter
    );
  }, [activeFilter, gallery.filters, gallery.items]);

  return (
    <section id="dokumentasi" className="bg-surface px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionEyebrow>{gallery.eyebrow}</SectionEyebrow>
        <h2 className="mt-3 max-w-2xl text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {gallery.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/60">
          {gallery.description}
        </p>

        {/* Filter pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {gallery.filters.map((filter: string) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                activeFilter === filter
                  ? "bg-primary text-white shadow-glow"
                  : "bg-white text-ink/60 hover:bg-primary/10 hover:text-primary"
              }`}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry-ish responsive grid */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filteredItems.map(
            (item: { src: string; alt: string; category: string }, idx: number) => (
              <div
                key={item.alt + idx}
                className={`group relative aspect-square overflow-hidden rounded-2xl ${
                  idx === 0 ? "col-span-2 row-span-2 aspect-auto" : ""
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <p className="absolute bottom-3 left-3 right-3 translate-y-2 text-xs font-medium text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  {item.alt}
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. CONTACT SECTION — form + secretariat info                        */
/* ------------------------------------------------------------------ */
function ContactSection({ contact }: { contact: Dictionary["contact"] }) {
  const [submitted, setSubmitted] = useState(false);

  // Demo-only handler: in production, wire this to your API route / email service.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="kontak" className="bg-surface-soft px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionEyebrow>{contact.eyebrow}</SectionEyebrow>
        <h2 className="mt-3 max-w-2xl text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {contact.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/60">
          {contact.description}
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl2 border border-ink/10 bg-white p-6 shadow-card sm:p-8 lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink/70">
                {contact.form.nameLabel}
                <input
                  required
                  type="text"
                  placeholder={contact.form.namePlaceholder}
                  className="rounded-xl border border-ink/10 bg-surface px-4 py-2.5 text-sm font-normal text-ink outline-none transition-colors focus:border-primary"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink/70">
                {contact.form.emailLabel}
                <input
                  required
                  type="email"
                  placeholder={contact.form.emailPlaceholder}
                  className="rounded-xl border border-ink/10 bg-surface px-4 py-2.5 text-sm font-normal text-ink outline-none transition-colors focus:border-primary"
                />
              </label>
            </div>

            <label className="mt-5 flex flex-col gap-1.5 text-sm font-semibold text-ink/70">
              {contact.form.messageLabel}
              <textarea
                required
                rows={5}
                placeholder={contact.form.messagePlaceholder}
                className="resize-none rounded-xl border border-ink/10 bg-surface px-4 py-2.5 text-sm font-normal text-ink outline-none transition-colors focus:border-primary"
              />
            </label>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5 hover:bg-primary-dark sm:w-auto"
            >
              {contact.form.submit}
              <Send className="h-4 w-4" />
            </button>

            {submitted && (
              <p role="status" className="mt-4 text-sm font-medium text-emerald-600">
                {contact.form.submit === "Send Message"
                  ? "Thanks — your message has been noted for this demo."
                  : "Terima kasih — pesanmu tercatat untuk demo ini."}
              </p>
            )}
          </form>

          {/* Info panel */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <InfoCard
              icon={MapPin}
              label={contact.info.addressLabel}
              value={contact.info.address}
            />
            <InfoCard
              icon={Mail}
              label={contact.info.emailLabel}
              value={contact.info.email}
              href={`mailto:${contact.info.email}`}
            />
            <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-card">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink/40">
                {contact.info.socialLabel}
              </p>
              <div className="mt-4 flex flex-col gap-3">
                {contact.info.social.map(
                  (social: { platform: string; handle: string; href: string }) => {
                    const Icon = SOCIAL_ICONS[social.platform] ?? Mail;
                    return (
                      <a
                        key={social.platform}
                        href={social.href}
                        className="flex items-center gap-3 rounded-xl px-2 py-1.5 text-sm font-medium text-ink/70 transition-colors hover:bg-primary/5 hover:text-primary"
                      >
                        <Icon className="h-4 w-4" />
                        {social.handle}
                      </a>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-6 shadow-card transition-colors hover:border-primary/30">
      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-ink/40">
          {label}
        </p>
        <p className="mt-1 text-sm font-medium leading-relaxed text-ink">
          {value}
        </p>
      </div>
    </div>
  );

  return href ? <a href={href}>{content}</a> : content;
}

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */
function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-widest text-primary">
      {children}
    </span>
  );
}
