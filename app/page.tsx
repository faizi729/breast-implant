import type { ReactNode } from "react";
import Image from "next/image";

const benefits = [
  {
    title: "Natural Results for Indian Body Types",
    copy: "Implant size, profile, and placement are planned around your frame, skin quality, and proportions so the result looks balanced and refined.",
  },
  {
    title: "Improved Symmetry",
    copy: "Breast augmentation can help correct visible asymmetry and restore proportion between the upper body and waist.",
  },
  {
    title: "Personalized Planning",
    copy: "Your consultation covers goals, body measurements, implant choices, incision options, and recovery expectations.",
  },
  {
    title: "Private Care Journey",
    copy: "From first enquiry to follow-up visits, every step is handled with confidentiality, discretion, and clear medical guidance.",
  },
];

const trustCards = [
  ["Surgeon-Led", "Consultation with a plastic surgery team"],
  ["India Based", "Care designed for Indian patients"],
  ["US-FDA", "Approved implant options discussed"],
  ["Follow-Up", "Post-surgery recovery guidance"],
];

const steps = [
  {
    title: "Book a Consultation",
    copy: "Share your goals, city, and medical history through a private consultation request.",
  },
  {
    title: "Discuss Implant Options",
    copy: "Understand implant type, profile, incision placement, and what suits your anatomy.",
  },
  {
    title: "Get a Surgical Plan",
    copy: "Receive a personalized plan with preparation, hospital setup, cost range, and recovery guidance.",
  },
  {
    title: "Begin Your Journey",
    copy: "Proceed only when you feel informed, comfortable, and medically cleared.",
  },
];

const services = [
  "Breast Augmentation",
  "Breast Lift With Implants",
  "Implant Revision",
  "Breast Asymmetry Correction",
  "Post-Pregnancy Volume Restoration",
  "Post-Surgery Follow-Up",
];

const beforeAfterImages: {
  src: string;
  alt: string;
  label: string;
}[] = Array.from({ length: 20 }, (_, index) => {
  const imageNumber = index + 1;

  return {
    src: `/${imageNumber}.jpg`,
    alt: `Breast implant before and after result ${imageNumber}`,
    label: `Result ${String(imageNumber).padStart(2, "0")}`,
  };
});

const reviews = [
  {
    quote:
      "The consultation was private, detailed, and respectful. I understood implant options, recovery, and cost before deciding.",
    name: "Patient, Mumbai",
  },
  {
    quote:
      "The team explained recovery clearly and stayed available after surgery. That support made the whole experience easier.",
    name: "Patient, Thane",
  },
  {
    quote:
      "I wanted a subtle result. The discussion focused on my body proportions and what would look natural in Indian clothing.",
    name: "Patient, Navi Mumbai",
  },
];

const faqs = [
  {
    question: "What is breast implant surgery?",
    answer:
      "Breast implant surgery, also called breast augmentation, uses silicone or saline implants to improve breast size, shape, projection, or symmetry.",
  },
  {
    question: "Will breast implants look natural?",
    answer:
      "Natural-looking results depend on implant size, profile, placement, your tissue coverage, and surgical planning. The consultation helps match options to your body proportions.",
  },
  {
    question: "How long does recovery take?",
    answer:
      "Many patients resume light routine activities within a few days, while exercise and full recovery usually take several weeks. Your surgeon will provide instructions based on your procedure.",
  },
  {
    question: "How much does breast augmentation cost in India?",
    answer:
      "Breast implant cost in India varies by implant brand, hospital setup, anesthesia, surgeon expertise, city, and whether a lift or correction is also needed. A consultation gives the most accurate estimate.",
  },
  {
    question: "Are breast implants safe?",
    answer:
      "Breast augmentation is commonly performed worldwide, but it is still surgery. Safety depends on proper evaluation, qualified surgical care, sterile facilities, and planned follow-up.",
  },
  {
    question: "Can implants correct sagging breasts?",
    answer:
      "Implants can add volume, but noticeable sagging may need a breast lift with or without implants. Your examination determines the right approach.",
  },
];

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bluevenusaesthetics.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalBusiness",
      "@id": `${siteUrl}/#business`,
      name: "Blue Venus Aesthetics Breast Implant Clinic",
      url: `${siteUrl}/`,
      medicalSpecialty: "PlasticSurgery",
      areaServed: ["India", "Mumbai", "Delhi", "Bengaluru", "Pune", "Thane", "Navi Mumbai"],
      description:
        "Doctor-led breast implant and breast augmentation consultations for Indian patients with personalized surgical planning.",
      potentialAction: {
        "@type": "ReserveAction",
        target: `${siteUrl}/#consultation`,
        name: "Book Breast Implant Consultation",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

const container = "mx-auto w-full max-w-[1160px] px-4 sm:px-6 xl:px-0";
const eyebrow =
  "inline-flex max-w-full rounded-full border border-sky-100 bg-white/80 px-3.5 py-2 text-center text-[0.68rem] font-semibold uppercase leading-5 tracking-[0.12em] text-sky-700 shadow-sm shadow-sky-100/70 sm:px-4 sm:text-xs sm:tracking-[0.18em]";
const heading =
  "font-serif text-[2.75rem] font-semibold leading-[0.92] tracking-[-0.025em] text-slate-950 sm:text-6xl lg:text-7xl";
const sectionHeading =
  "font-serif text-[2.35rem] font-semibold leading-[1.02] tracking-[-0.02em] text-slate-950 sm:text-4xl lg:text-5xl";
const bodyText = "text-base leading-7 text-slate-600 sm:text-lg sm:leading-8";
const primaryButton =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-slate-950 px-5 text-center text-sm font-bold text-white shadow-xl shadow-sky-950/15 transition hover:-translate-y-0.5 hover:bg-sky-950 sm:px-6";
const secondaryButton =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-sky-100 bg-white px-5 text-center text-sm font-bold text-slate-950 shadow-sm shadow-sky-100 transition hover:-translate-y-0.5 hover:border-sky-200 hover:bg-sky-50 sm:px-6";
const card =
  "animate-fade-up rounded-[1.5rem] border border-sky-100/80 bg-white/85 p-5 shadow-[0_24px_80px_rgba(14,116,144,0.08)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_28px_90px_rgba(14,116,144,0.13)] sm:rounded-[2rem] sm:p-6";
const input =
  "w-full rounded-2xl border border-sky-100 bg-white px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-300 focus:ring-4 focus:ring-sky-100";

function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3 text-slate-600">
      <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-sky-100 text-xs font-black text-sky-700">
        ✓
      </span>
      <span className="leading-7">{children}</span>
    </li>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="animate-fade-in sticky top-0 z-30 border-b border-sky-100/70 bg-white/85 backdrop-blur-2xl">
        <div className={`${container} flex items-center justify-between gap-3 py-3 sm:gap-6 sm:py-4`}>
          <a
            className="flex min-w-0 items-center gap-2.5 font-serif text-lg font-semibold tracking-[-0.02em] text-slate-950 sm:gap-3 sm:text-xl"
            href="#"
            aria-label="Blue Venus Aesthetics home"
          >
            <span className="animate-glow-pulse grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-sky-300 to-blue-500 text-xs font-black text-white shadow-lg shadow-sky-300/40 sm:size-11 sm:text-sm">
              BV
            </span>
            <span className="truncate">Blue Venus Aesthetics</span>
          </a>
          <nav
            className="hidden items-center gap-7 text-sm font-medium text-slate-500 lg:flex"
            aria-label="Primary navigation"
          >
            <a className="transition hover:text-sky-700" href="#benefits">
              Benefits
            </a>
            <a className="transition hover:text-sky-700" href="#process">
              Process
            </a>
            <a className="transition hover:text-sky-700" href="#doctor">
              Expertise
            </a>
            <a className="transition hover:text-sky-700" href="#faq">
              FAQs
            </a>
          </nav>
          <a className={`${primaryButton} hidden sm:inline-flex`} href="#consultation">
            Book Consultation
          </a>
        </div>
      </header>

      <section className="relative py-12 sm:py-20 lg:py-24">
        <Image
          src="/hero-breast-consultation.svg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="animate-ken-burns-soft absolute inset-0 -z-20 object-cover opacity-75"
          aria-hidden="true"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-white/95 to-white/75 lg:bg-gradient-to-r lg:from-white lg:via-white/95 lg:to-white/55" />
        <div className="animate-glow-pulse absolute left-1/2 top-10 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-sky-100/70 blur-3xl" />
        <div className={`${container} grid items-center gap-8 lg:grid-cols-[1.08fr_0.72fr] lg:gap-10`}>
          <div>
            <p className={`${eyebrow} animate-fade-up`}>Plastic surgeon-led breast implant care in India</p>
            <h1 className={`${heading} animate-fade-up animation-delay-100 mt-5 max-w-4xl sm:mt-6`}>
              Breast implant surgery for Indian women with{" "}
              <span className="bg-gradient-to-r from-sky-500 to-blue-700 bg-clip-text text-transparent">
                natural-looking
              </span>{" "}
              results
            </h1>
            <p className={`${bodyText} animate-fade-up animation-delay-200 mt-5 max-w-2xl sm:mt-7`}>
              A premium, confidential consultation experience for Indian
              patients exploring fuller volume, improved symmetry, or restored
              breast shape after weight change, pregnancy, or aging.
            </p>
            <div className="animate-fade-up animation-delay-300 mt-7 grid gap-3 sm:mt-9 sm:flex sm:flex-wrap sm:gap-4">
              <a className={`${primaryButton} w-full sm:w-auto`} href="#consultation">
                Start Your Consultation
              </a>
              <a className={`${secondaryButton} w-full sm:w-auto`} href="#faq">
                Learn About Surgery
              </a>
            </div>
            <div
              className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 xl:grid-cols-4"
              aria-label="Clinic highlights"
            >
              {[
                ["Private", "Discreet consultation"],
                ["India", "Clinic-based planning"],
                ["US-FDA", "Implant options"],
                ["Custom", "Indian body proportions"],
              ].map(([title, copy], index) => (
                <div
                  className="animate-fade-up rounded-2xl border border-sky-100 bg-white/80 p-4 shadow-sm shadow-sky-100 transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:bg-white sm:rounded-3xl sm:p-5"
                  key={title}
                  style={{ animationDelay: `${360 + index * 90}ms` }}
                >
                  <strong className="block font-serif text-3xl font-semibold leading-none tracking-[-0.02em] text-slate-950 sm:text-4xl">
                    {title}
                  </strong>
                  <span className="mt-1 block text-sm leading-6 text-slate-500">
                    {copy}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <aside
            className="animate-fade-up animation-delay-300 relative rounded-[1.75rem] border border-white bg-white/90 p-5 shadow-[0_30px_100px_rgba(14,116,144,0.16)] backdrop-blur transition duration-300 hover:-translate-y-1 sm:rounded-[2.25rem] sm:p-6 md:p-8"
            id="consultation"
          >
            <div className="animate-float-soft absolute -right-8 -top-8 -z-10 size-36 rounded-full bg-sky-200/50 blur-2xl" />
            <h2 className="font-serif text-3xl font-semibold leading-none tracking-[-0.02em] text-slate-950 sm:text-4xl">
              Book a Private Consultation
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              Share your details and the clinic coordinator will call you to
              schedule a confidential appointment with the doctor&apos;s team.
            </p>
            <form className="mt-7 grid gap-4">
              <label className="grid gap-2 text-sm font-bold text-slate-800">
                Full name
                <input className={input} name="name" type="text" placeholder="Your name" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-800">
                Mobile number
                <input
                  className={input}
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-800">
                Treatment interest
                <select className={input} name="treatment" defaultValue="">
                  <option value="" disabled>
                    Select treatment
                  </option>
                  <option>Breast Augmentation</option>
                  <option>Breast Lift With Implants</option>
                  <option>Implant Revision</option>
                  <option>Breast Asymmetry Correction</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-800">
                City
                <select className={input} name="city" defaultValue="">
                  <option value="" disabled>
                    Select city
                  </option>
                  <option>Mumbai</option>
                  <option>Delhi NCR</option>
                  <option>Bengaluru</option>
                  <option>Pune</option>
                  <option>Other city in India</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-800">
                Message
                <textarea
                  className={`${input} min-h-24 resize-y`}
                  name="message"
                  placeholder="Tell us what you would like to improve"
                />
              </label>
              <button className={`${primaryButton} w-full`} type="submit">
                Request Call Back
              </button>
            </form>
          </aside>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className={`${container} grid gap-5 sm:grid-cols-2 lg:grid-cols-4`}>
          {trustCards.map(([title, copy], index) => (
            <article
              className={card}
              key={title}
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-sky-50 text-lg font-black text-sky-700">
                +
              </span>
              <h2 className="text-lg font-extrabold tracking-tight text-slate-950">
                {title}
              </h2>
              <p className="mt-2 leading-7 text-slate-600">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24" id="benefits">
        <div className={`${container} grid items-center gap-8 lg:grid-cols-[0.85fr_1fr] lg:gap-12`}>
          <div className="animate-fade-up relative min-h-[340px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-100 via-white to-blue-200 shadow-[0_30px_100px_rgba(14,116,144,0.16)] sm:min-h-[460px] sm:rounded-[2.75rem]">
            <div className="animate-float-soft absolute left-6 top-8 size-36 rounded-full border-[22px] border-white/70 sm:left-10 sm:top-12 sm:size-48 sm:border-[28px]" />
            <div className="animate-glow-pulse absolute -bottom-16 -right-12 size-56 rounded-full bg-white/55 sm:size-72" />
            <div className="absolute inset-x-4 bottom-4 rounded-[1.5rem] border border-white/70 bg-white/60 p-5 shadow-xl shadow-sky-950/10 backdrop-blur-xl sm:inset-x-6 sm:bottom-6 sm:rounded-[2rem] sm:p-6">
              <strong className="block font-serif text-3xl font-semibold leading-none tracking-[-0.02em] text-slate-950 sm:text-4xl">
                Designed around you
              </strong>
              <span className="mt-2 block text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                Implant planning balances your goals with body proportions,
                tissue quality, lifestyle, and recovery comfort.
              </span>
            </div>
          </div>
          <div>
            <div className="max-w-3xl">
            <p className={`${eyebrow} animate-fade-up`}>Breast augmentation for Indian patients</p>
              <h2 className={`${sectionHeading} animate-fade-up animation-delay-100 mt-5`}>
                A personalized way to restore{" "}
                <span className="text-sky-700">volume and balance</span>
              </h2>
              <p className={`${bodyText} animate-fade-up animation-delay-200 mt-5`}>
                Breast implant surgery is not only about increasing size. For
                Indian patients, a good result considers chest width, existing
                breast tissue, skin tone, scar placement, clothing preferences,
                cleavage goals, and how your body will heal.
              </p>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {benefits.map((benefit, index) => (
                <article
                  className={card}
                  key={benefit.title}
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <h3 className="text-lg font-extrabold tracking-tight text-slate-950">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-600">{benefit.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24" id="process">
        <div className={container}>
          <div className="mx-auto max-w-3xl text-center">
            <p className={`${eyebrow} animate-fade-up`}>Simple, informed, confidential</p>
            <h2 className={`${sectionHeading} animate-fade-up animation-delay-100 mt-5`}>
              Start your doctor consultation in{" "}
              <span className="text-sky-700">4 clear steps</span>
            </h2>
            <p className={`${bodyText} animate-fade-up animation-delay-200 mt-5`}>
              The goal is to help you make a confident medical decision, not to
              rush you into surgery.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <article
                className={card}
                key={step.title}
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <span className="mb-5 grid size-12 place-items-center rounded-full bg-slate-950 text-sm font-black text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-extrabold tracking-tight text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24" id="doctor">
        <div className={`${container} grid items-center gap-8 lg:grid-cols-2 lg:gap-10`}>
          <div>
            <p className={`${eyebrow} animate-fade-up`}>Indian plastic surgeon-led care</p>
            <h2 className={`${sectionHeading} animate-fade-up animation-delay-100 mt-5`}>
              Built for a doctor who values{" "}
              <span className="text-sky-700">safety, proportion, and trust</span>
            </h2>
            <p className={`${bodyText} animate-fade-up animation-delay-200 mt-5`}>
              The landing page is positioned around a qualified Indian plastic
              surgeon who explains choices clearly, screens suitability, and
              sets realistic expectations before any surgery is planned.
            </p>
            <ul className="mt-7 grid gap-4">
              <CheckItem>Detailed consultation for implant size, type, profile, and placement.</CheckItem>
              <CheckItem>Transparent discussion of recovery, scar placement, risks, and cost in India.</CheckItem>
              <CheckItem>Hospital or day-care surgical setup with anesthesia and safety checks.</CheckItem>
              <CheckItem>Post-operative review plan for healing, garment use, and long-term comfort.</CheckItem>
            </ul>
          </div>
          <div className="animate-fade-up animation-delay-200 rounded-[1.75rem] border border-sky-100 bg-white p-5 shadow-[0_30px_100px_rgba(14,116,144,0.12)] transition duration-300 hover:-translate-y-1 sm:rounded-[2.25rem] sm:p-8">
            <h2 className="font-serif text-3xl font-semibold leading-none tracking-[-0.02em] text-slate-950 sm:text-4xl">
              What Indian patients usually ask
            </h2>
            <ul className="mt-7 grid gap-4">
              <CheckItem>Which implant size will suit my body?</CheckItem>
              <CheckItem>Should I choose round or anatomical implants?</CheckItem>
              <CheckItem>Will I need a lift along with implants?</CheckItem>
              <CheckItem>What is the cost, downtime, scar visibility, and follow-up schedule?</CheckItem>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24">
        <div className={container}>
          <div className="mx-auto max-w-3xl text-center">
            <p className={`${eyebrow} animate-fade-up`}>Breast surgery services in India</p>
            <h2 className={`${sectionHeading} animate-fade-up animation-delay-100 mt-5`}>
              Comprehensive care for{" "}
              <span className="text-sky-700">shape and confidence</span>
            </h2>
          </div>
          <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article
                className={card}
                key={service}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-sky-50 text-sm font-black text-sky-700">
                  BV
                </span>
                <h3 className="text-lg font-extrabold tracking-tight text-slate-950">
                  {service}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  Doctor evaluation helps decide whether this option is right
                  for your goals, anatomy, lifestyle, and recovery plan.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24" id="before-after">
        <div className={container}>
          <div className="mx-auto max-w-3xl text-center">
            <p className={`${eyebrow} animate-fade-up`}>Before and after results</p>
            <h2 className={`${sectionHeading} animate-fade-up animation-delay-100 mt-5`}>
              Subtle transformations with{" "}
              <span className="text-sky-700">natural-looking outcomes</span>
            </h2>
            <p className={`${bodyText} animate-fade-up animation-delay-200 mt-5`}>
              Review result photos during consultation to understand proportion,
              symmetry, scar placement, and realistic outcomes for your body.
            </p>
          </div>

          {beforeAfterImages.length > 0 ? (
            <div className="before-after-viewport animate-fade-up animation-delay-200 -mx-4 mt-10 py-5 sm:-mx-6 xl:mx-0">
              <div className="before-after-track">
                {[0, 1].map((groupIndex) => (
                  <div
                    className="before-after-group"
                    aria-hidden={groupIndex === 1}
                    key={groupIndex}
                  >
                    {beforeAfterImages.map((image) => (
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={720}
                        height={560}
                        sizes="(max-width: 640px) 72vw, (max-width: 1024px) 58vw, 520px"
                        className="h-[320px] w-auto max-w-none shrink-0 rounded-[1.5rem] object-contain shadow-[0_24px_70px_rgba(14,116,144,0.12)] sm:h-[440px] lg:h-[500px]"
                        key={`${groupIndex}-${image.src}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="animate-fade-up animation-delay-200 mt-10 rounded-[1.75rem] border border-dashed border-sky-200 bg-white/80 p-6 text-center shadow-[0_24px_80px_rgba(14,116,144,0.08)] sm:rounded-[2.5rem] sm:p-10">
              <p className="font-serif text-3xl font-semibold leading-none text-slate-950 sm:text-4xl">
                Before/after images are ready to be added
              </p>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
                Add the uploaded result images to `public/` and list their
                paths in `beforeAfterImages` to start the infinite carousel.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24">
        <div className={container}>
          <div className="mx-auto max-w-3xl text-center">
            <p className={`${eyebrow} animate-fade-up`}>Patient-first Indian clinic experience</p>
            <h2 className={`${sectionHeading} animate-fade-up animation-delay-100 mt-5`}>
              Real conversations, clear expectations,{" "}
              <span className="text-sky-700">better decisions</span>
            </h2>
          </div>
          <div className="mt-8 grid gap-5 sm:mt-10 lg:grid-cols-3">
            {reviews.map((review, index) => (
              <article
                className={card}
                key={review.name}
                style={{ animationDelay: `${index * 110}ms` }}
              >
                <div className="mb-5 tracking-[0.14em] text-amber-400" aria-label="Five star review">
                  ★★★★★
                </div>
                <p className="leading-8 text-slate-600">“{review.quote}”</p>
                <div className="mt-6 font-extrabold text-sky-800">{review.name}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24" id="faq">
        <div className={container}>
          <div className="mx-auto max-w-3xl text-center">
            <p className={`${eyebrow} animate-fade-up`}>Breast implant FAQs for India</p>
            <h2 className={`${sectionHeading} animate-fade-up animation-delay-100 mt-5`}>
              Answers before you <span className="text-sky-700">book surgery</span>
            </h2>
          </div>
          <div className="mt-8 grid gap-5 sm:mt-10 lg:grid-cols-2">
            {faqs.map((faq, index) => (
              <article
                className={card}
                key={faq.question}
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <h3 className="text-lg font-extrabold tracking-tight text-slate-950">
                  {faq.question}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24">
        <div className={container}>
          <div className="animate-fade-up grid items-center gap-6 rounded-[1.75rem] bg-gradient-to-br from-slate-950 via-sky-950 to-blue-900 p-5 text-white shadow-[0_30px_100px_rgba(14,116,144,0.22)] transition duration-300 hover:-translate-y-1 sm:rounded-[2.5rem] sm:p-8 md:p-12 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 className="font-serif text-3xl font-semibold leading-[1.02] tracking-[-0.02em] sm:text-5xl">
                Ready to discuss breast implants with a doctor?
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-sky-100/80 sm:mt-5 sm:text-lg sm:leading-8">
                Book a private consultation to understand implant options,
                surgery planning, recovery, expected cost in India, and whether
                breast augmentation is medically suitable for you.
              </p>
            </div>
            <a className={`${secondaryButton} w-full sm:w-auto`} href="#consultation">
              Book Now
            </a>
          </div>
        </div>
      </section>

      <footer className="py-10 text-sm text-slate-500">
        <div className={`${container} flex flex-col justify-between gap-4 border-t border-sky-100 pt-7 sm:flex-row`}>
          <span>© 2026 Blue Venus Aesthetics. Plastic surgery clinic in India.</span>
          <span>Results vary. Doctor consultation is required for suitability.</span>
        </div>
      </footer>
    </main>
  );
}
