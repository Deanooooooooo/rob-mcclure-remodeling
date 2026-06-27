"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import {
  ArrowUpRight,
  BadgeCheck,
  Bath,
  Building2,
  Clock3,
  Facebook,
  Hammer,
  Home,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const assets = (name: string) => `${basePath}/assets/${name}`;

const businessName = "Rob McClure Remodeling";
const phoneDisplay = "(412) 758-6665";
const phoneHref = "tel:+14127586665";
const address = "592 Windy Hill Dr, Plum, PA 15239";
const facebookUrl = "https://www.facebook.com/people/Rob-McClure-Remodeling/100063917894212/";
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Rob%20McClure%20Remodeling%20592%20Windy%20Hill%20Dr%20Plum%20PA%2015239";

const services = [
  {
    icon: Bath,
    title: "Bathroom remodeling",
    body: "Tub-to-shower conversions, tile, fixtures, flooring, paint and the finish work that makes a bathroom feel complete.",
  },
  {
    icon: Home,
    title: "Kitchen remodeling",
    body: "Kitchen updates including cabinets, flooring, layout details and practical carpentry for lived-in homes.",
  },
  {
    icon: Ruler,
    title: "Flooring and finishes",
    body: "Luxury vinyl plank, bamboo flooring, tile bases, trim and clean transitions between rooms.",
  },
  {
    icon: Hammer,
    title: "Carpentry and remodel details",
    body: "Custom shelving, plaster repair, wall prep, electrical finish details and general remodeling tasks.",
  },
];

const proofPoints = [
  "Ex-union carpenter experience behind kitchen and bath remodeling work for more than 35 years.",
  "Pennsylvania home improvement contractor listing under HIC PA101590 at the Plum address.",
  "Project examples include tub-to-shower work, custom open shelving, flooring and kitchen remodeling.",
  "Phone-first contact keeps the next step simple: call with the room, address, access and what needs changing.",
];

const visuals = [
  {
    src: "bath.jpg",
    alt: "Tub-to-shower bathroom remodel image from Rob McClure Remodeling Facebook post",
    title: "Tub-to-shower remodel",
    body: "Shower conversion, shelving and flooring scope.",
  },
  {
    src: "kitchen.jpg",
    alt: "Kitchen remodel image from Rob McClure Remodeling Facebook post",
    title: "Kitchen remodel",
    body: "Cabinet, flooring and finish-detail work.",
  },
  {
    src: "profile.jpg",
    alt: "Rob McClure Remodeling Facebook profile image",
    title: "Local Plum remodeler",
    body: "Kitchen and bath remodeling contact point.",
  },
];

const faqs = [
  ["What work should I call about?", "Kitchen and bath remodeling, tub-to-shower conversions, flooring, tile, custom shelving and remodeling details."],
  ["Is there an email route?", "Call is the direct enquiry route for this business, so the page does not send customers into an unverified inbox."],
  ["What should I have ready?", "The room type, address, rough scope, access notes, timeline and any fixture or finish choices already made."],
  ["Where is the business based?", "Rob McClure Remodeling is listed in Plum, Pennsylvania, serving the Pittsburgh-area remodeling market."],
];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      className="group w-full rounded-xl border border-white/10 bg-white/[0.045] p-5 text-left transition hover:border-amber-300/35 hover:bg-white/[0.075]"
      onClick={() => setOpen((current) => !current)}
      type="button"
    >
      <span className="flex items-center justify-between gap-4 text-base font-black text-white">
        {q}
        <ArrowUpRight className={`shrink-0 text-amber-200 transition ${open ? "-rotate-45" : ""}`} size={19} />
      </span>
      {open ? <span className="mt-4 block text-sm leading-7 text-white/70">{a}</span> : null}
    </button>
  );
}

export default function Page() {
  const main = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.28], [0, -70]);
  const [projectType, setProjectType] = useState("Bathroom remodel");
  const [area, setArea] = useState("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false });
    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        y: 42,
        opacity: 0,
        duration: 0.8,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: ".services-grid", start: "top 74%" },
      });
      const track = document.querySelector<HTMLElement>(".gallery-track");
      const media = gsap.matchMedia();
      media.add("(min-width: 768px)", () => {
        if (!track) return;
        const overflow = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);
        gsap.to(track, {
          x: () => -overflow(),
          ease: "none",
          scrollTrigger: {
            trigger: ".gallery-stage",
            start: "top top",
            end: () => `+=${Math.max(1300, overflow() + window.innerHeight * 0.75)}`,
            scrub: 0.45,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });
      gsap.to(".proof-line", {
        scaleX: 1,
        transformOrigin: "left center",
        ease: "none",
        scrollTrigger: { trigger: ".proof-section", start: "top 70%", end: "bottom 42%", scrub: true },
      });
      return () => media.revert();
    }, main);
    return () => ctx.revert();
  }, []);

  const callPrompt = `Call about: ${projectType}${area ? ` in ${area}` : ""}${details ? ` - ${details}` : ""}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: businessName,
    image: `${basePath}/assets/profile.jpg`,
    telephone: "+14127586665",
    address: {
      "@type": "PostalAddress",
      streetAddress: "592 Windy Hill Dr",
      addressLocality: "Plum",
      addressRegion: "PA",
      postalCode: "15239",
      addressCountry: "US",
    },
    areaServed: ["Plum", "Pittsburgh", "Allegheny County"],
    url: "https://deanooooooooo.github.io/rob-mcclure-remodeling/",
    sameAs: [facebookUrl],
    description: "Kitchen and bath remodeling contractor in Plum, PA.",
  };

  return (
    <main ref={main} className="min-h-screen overflow-hidden bg-[#f2f0eb] text-[#171512]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/12 bg-[#171512]/88 text-white backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-amber-100/20 bg-white/10">
              <Image src={assets("profile.jpg")} alt="Rob McClure Remodeling profile image" fill sizes="56px" className="object-cover" priority />
            </span>
            <span className="min-w-0">
              <span className="block text-lg font-black leading-tight">Rob McClure Remodeling</span>
              <span className="block text-sm font-semibold text-white/68">Kitchen and bath remodeling</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-black lg:flex">
            <a href="#services" className="transition hover:text-amber-200">Services</a>
            <a href="#work" className="transition hover:text-amber-200">Work</a>
            <a href="#proof" className="transition hover:text-amber-200">Proof</a>
            <a href="#contact" className="transition hover:text-amber-200">Contact</a>
          </nav>
          <a href={phoneHref} className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-xl bg-amber-200 px-4 py-3 text-sm font-black text-[#171512] shadow-[0_16px_48px_rgba(251,191,36,0.18)] transition hover:bg-white sm:px-5">
            <Phone size={18} />
            <span className="hidden sm:inline">{phoneDisplay}</span>
          </a>
        </div>
      </header>

      <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-[#171512] px-4 pb-14 pt-28 text-white sm:px-8 lg:pt-24">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <Image src={assets("remodel-hero-bg.png")} alt="Warm kitchen and bath remodeling background" fill sizes="100vw" priority className="object-cover opacity-74" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,21,18,0.98)_0%,rgba(23,21,18,0.82)_44%,rgba(23,21,18,0.34)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(23,21,18,0.74)_0%,rgba(23,21,18,0.12)_42%,rgba(23,21,18,0.52)_100%)]" />
          <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:42px_42px]" />
        </motion.div>
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[0.9fr_0.86fr] xl:gap-12">
          <Reveal>
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-100/24 bg-amber-100/12 px-4 py-2 text-sm font-black text-amber-100">
              <ShieldCheck size={18} /> Plum, PA kitchen and bath remodeling
            </div>
            <h1 className="max-w-4xl text-4xl font-black leading-[1.02] sm:text-6xl lg:text-[4.35rem] xl:text-[4.65rem]">
              Practical kitchen and bath remodels with carpenter-level detail.
            </h1>
            <p className="mt-7 max-w-2xl text-lg font-medium leading-8 text-white/76 sm:text-xl">
              Rob McClure Remodeling handles bathrooms, kitchens, flooring, shelving and finish details for homeowners around Plum and Pittsburgh.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={phoneHref} className="inline-flex min-h-14 items-center gap-2 rounded-xl bg-amber-200 px-6 py-4 text-base font-black text-[#171512] shadow-[0_22px_80px_rgba(251,191,36,0.22)] transition hover:bg-white">
                <Phone size={20} /> Call {phoneDisplay}
              </a>
              <a href="#work" className="inline-flex min-h-14 items-center gap-2 rounded-xl border border-white/18 bg-white/10 px-6 py-4 text-base font-black text-white backdrop-blur-xl transition hover:bg-white hover:text-[#171512]">
                <ArrowUpRight size={20} /> See project proof
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-4">
              <form className="rounded-2xl border border-white/16 bg-white/[0.11] p-5 shadow-[0_24px_90px_rgba(0,0,0,0.38)] backdrop-blur-2xl sm:p-6" onSubmit={(event) => event.preventDefault()}>
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-black uppercase text-amber-100">Project call planner</p>
                    <h2 className="mt-2 text-3xl font-black leading-tight text-white">Have the remodel details ready.</h2>
                  </div>
                  <Wrench className="shrink-0 text-amber-200" size={34} />
                </div>
                <div className="grid gap-3">
                  <select value={projectType} onChange={(event) => setProjectType(event.target.value)} className="min-h-13 rounded-xl border border-white/12 bg-white/92 px-4 text-base font-semibold text-[#171512] outline-none ring-amber-300 transition focus:ring-4">
                    <option>Bathroom remodel</option>
                    <option>Tub-to-shower conversion</option>
                    <option>Kitchen remodel</option>
                    <option>Flooring / tile</option>
                    <option>Carpentry / shelving</option>
                    <option>General remodeling</option>
                  </select>
                  <input value={area} onChange={(event) => setArea(event.target.value)} className="min-h-13 rounded-xl border border-white/12 bg-white/92 px-4 text-base font-semibold text-[#171512] outline-none ring-amber-300 transition focus:ring-4" placeholder="Town / neighborhood" />
                  <textarea value={details} onChange={(event) => setDetails(event.target.value)} className="min-h-28 rounded-xl border border-white/12 bg-white/92 px-4 py-3 text-base font-semibold leading-7 text-[#171512] outline-none ring-amber-300 transition focus:ring-4" placeholder="Room, rough scope, access, fixtures, flooring, timeline..." />
                </div>
                <a href={phoneHref} aria-label={callPrompt} className="mt-4 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-amber-200 px-6 py-4 text-base font-black text-[#171512] transition hover:bg-white">
                  <Phone size={20} /> Call with these details
                </a>
                <p className="mt-4 text-sm font-semibold leading-6 text-white/64">Call is the direct enquiry route for this business.</p>
              </form>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-white/12 bg-white/8">
                  <Image src={assets("bath.jpg")} alt="Bathroom remodel proof from Rob McClure Remodeling" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" priority />
                </div>
                <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-white/12 bg-white/8">
                  <Image src={assets("kitchen.jpg")} alt="Kitchen remodel proof from Rob McClure Remodeling" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" priority />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="services" className="bg-[#f2f0eb] px-4 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-3xl">
            <p className="mb-3 text-sm font-black uppercase text-amber-700">Remodeling services</p>
            <h2 className="text-4xl font-black leading-none sm:text-6xl">The rooms and details homeowners usually need sorted.</h2>
          </Reveal>
          <div className="services-grid mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {services.map((item) => (
              <article key={item.title} className="service-card rounded-2xl border border-[#171512]/10 bg-white p-6 shadow-[0_18px_60px_rgba(23,21,18,0.08)]">
                <item.icon className="mb-7 text-amber-700" size={34} />
                <h3 className="text-2xl font-black leading-tight">{item.title}</h3>
                <p className="mt-4 text-base font-medium leading-7 text-[#5e564c]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="gallery-stage overflow-hidden bg-[#171512] py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <p className="mb-3 text-sm font-black uppercase text-amber-200">Project proof</p>
            <h2 className="max-w-4xl text-4xl font-black leading-none sm:text-6xl">Bathroom and kitchen work with the details kept visible.</h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-white/68">
              Tub-to-shower work, kitchen updates and local remodeling contact details are shown in a clean proof section.
            </p>
          </Reveal>
        </div>
        <div className="gallery-track mx-auto mt-12 grid w-full max-w-7xl grid-cols-1 gap-4 px-4 sm:px-8 md:flex md:w-max md:max-w-none md:gap-6">
          {visuals.map((item) => (
            <motion.figure key={item.src} className="relative h-[72vh] max-h-[680px] min-h-[480px] w-full shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:min-h-[560px] md:h-[660px] md:w-[500px]" whileHover={{ y: -10, scale: 1.012 }}>
              <Image src={assets(item.src)} alt={item.alt} fill sizes="(min-width: 768px) 500px, 100vw" loading="eager" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/68 to-transparent p-5">
                <span className="block text-xl font-black">{item.title}</span>
                <span className="mt-1 block text-sm font-bold text-white/70">{item.body}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section id="proof" className="proof-section bg-white px-4 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.78fr_1fr]">
          <Reveal>
            <p className="mb-3 text-sm font-black uppercase text-amber-700">Useful proof</p>
            <h2 className="text-4xl font-black leading-none sm:text-6xl">Why a homeowner can make the call with confidence.</h2>
            <div className="proof-line mt-8 h-1 w-full origin-left scale-x-0 rounded-full bg-amber-400" />
          </Reveal>
          <div className="grid gap-4">
            {proofPoints.map((point) => (
              <Reveal key={point}>
                <div className="flex gap-4 rounded-2xl border border-[#171512]/10 bg-[#f2f0eb] p-5">
                  <BadgeCheck className="mt-1 shrink-0 text-amber-700" size={24} />
                  <p className="text-base font-bold leading-7 text-[#453e36]">{point}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#201b16] px-4 py-24 text-white sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.86fr]">
          <Reveal>
            <p className="mb-3 text-sm font-black uppercase text-amber-200">Common questions</p>
            <h2 className="text-4xl font-black leading-none sm:text-6xl">Before calling about a remodel.</h2>
          </Reveal>
          <div className="grid gap-3">
            {faqs.map(([q, a]) => <FAQItem key={q} q={q} a={a} />)}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#f2f0eb] px-4 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl border border-[#171512]/10 bg-white shadow-[0_24px_90px_rgba(23,21,18,0.12)] lg:grid-cols-[0.92fr_1.08fr]">
          <div className="p-6 sm:p-9 lg:p-12">
            <p className="mb-3 text-sm font-black uppercase text-amber-700">Contact and map</p>
            <h2 className="text-4xl font-black leading-none sm:text-5xl">Rob McClure Remodeling in Plum, PA.</h2>
            <div className="mt-8 grid gap-4">
              <a href={phoneHref} className="flex items-center gap-4 rounded-xl bg-[#171512] p-4 text-white transition hover:bg-[#2d261f]"><Phone className="text-amber-200" /> <span className="font-black">{phoneDisplay}</span></a>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl bg-[#f2f0eb] p-4 transition hover:bg-amber-100"><MapPin className="text-amber-700" /> <span className="font-black">{address}</span></a>
              <a href={facebookUrl} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl bg-[#f2f0eb] p-4 transition hover:bg-amber-100"><Facebook className="text-amber-700" /> <span className="font-black">Facebook profile and project posts</span></a>
            </div>
            <p className="mt-7 flex items-center gap-2 text-base font-bold text-[#5e564c]"><Clock3 size={20} /> Call directly to discuss project scope and availability.</p>
          </div>
          <div className="relative min-h-[420px] overflow-hidden bg-[#171512]">
            <Image src={assets("remodel-hero-bg.png")} alt="Kitchen and bath remodeling interior background" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-82" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171512]/92 via-[#171512]/48 to-[#171512]/14" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <p className="text-sm font-black uppercase text-amber-200">Location</p>
              <p className="mt-2 max-w-xl text-2xl font-black leading-tight">Listed in Plum, PA. Use the address link for directions instead of an embedded map.</p>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-amber-200 px-5 py-3 text-sm font-black text-[#171512] transition hover:bg-white">
                <MapPin size={18} /> Open address in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#171512] px-4 py-10 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xl font-black">Rob McClure Remodeling</p>
            <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-white/58">Kitchen and bath remodeling in Plum and the Pittsburgh area.</p>
          </div>
          <div className="flex gap-3">
            <a href={phoneHref} aria-label="Call Rob McClure Remodeling" className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-white/10 text-white transition hover:bg-white hover:text-[#171512]"><Phone size={20} /></a>
            <a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Rob McClure Remodeling on Facebook" className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-white/10 text-white transition hover:bg-white hover:text-[#171512]"><Facebook size={20} /></a>
            <a href={mapsUrl} target="_blank" rel="noreferrer" aria-label="Rob McClure Remodeling on Google Maps" className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-white/10 text-white transition hover:bg-white hover:text-[#171512]"><Building2 size={20} /></a>
          </div>
        </div>
      </footer>
    </main>
  );
}
