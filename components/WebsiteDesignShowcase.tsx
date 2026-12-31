import Image from "next/image";

const concepts = [
  { slug: "veyra-reserve", name: "Veyra Reserve", industry: "Luxury hospitality", detail: "Cinematic resort homepage with editorial typography and immersive photography.", alt: "Luxury resort website design concept featuring a green mountain retreat, editorial headline and understated navigation." },
  { slug: "terrace-atelier", name: "Terrace Atelier", industry: "Real estate", detail: "Architecture-led visual storytelling with a sophisticated property presentation.", alt: "Premium real estate website design concept with elegant typography, contemporary architecture and warm neutral colours." },
  { slug: "form-and-field", name: "Form & Field", industry: "E-commerce", detail: "An editorial luxury storefront built around product imagery and a refined shopping experience.", alt: "Luxury lifestyle e-commerce website design concept with a cream handbag, warm tones and minimalist storefront typography." },
  { slug: "northline-advisory", name: "Northline Advisory", industry: "Corporate & B2B", detail: "Confident enterprise design with structured service communication and contemporary imagery.", alt: "Corporate advisory website design concept with deep navy typography, professional imagery and structured service sections." },
  { slug: "saffron-and-ember", name: "Saffron & Ember", industry: "Restaurant", detail: "A richly atmospheric restaurant homepage with fine-dining photography and elegant styling.", alt: "Fine-dining restaurant website design concept with dark tones, refined serif typography and an artfully plated dish." },
  { slug: "alba-health", name: "Alba Health", industry: "Healthcare", detail: "A welcoming, considered clinic homepage with clean navigation and clear service presentation.", alt: "Healthcare clinic website design concept with a bright reception photograph, mint accents and clear typography." },
] as const;

export default function WebsiteDesignShowcase() {
  return (
    <section id="design-showcase" className="container-page scroll-mt-24 py-14 lg:py-20" aria-labelledby="design-showcase-title">
      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="eyebrow">Website design showcase</p>
          <h2 id="design-showcase-title" className="mt-3 text-display-md">Different businesses. Distinct digital experiences.</h2>
        </div>
        <p className="max-w-xl text-base leading-relaxed text-slate-600">Explore six original visual concepts for different industries, each with its own design identity. These are illustrative website mockups, not completed client projects.</p>
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-2 lg:gap-7">
        {concepts.map((concept) => (
          <figure key={concept.slug} className="min-w-0 overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-[0_12px_35px_rgba(49,46,129,0.06)]">
            <div className="relative aspect-[3/2] overflow-hidden border-b border-indigo-100 bg-slate-50">
              <Image
                src={`/images/showcase/${concept.slug}.webp`}
                alt={concept.alt}
                fill
                sizes="(min-width: 1024px) 590px, 94vw"
                unoptimized
                loading="lazy"
                className="object-contain"
              />
            </div>
            <figcaption className="p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-heading text-lg font-bold tracking-tight text-slate-900">{concept.name}</h3>
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-800">{concept.industry}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{concept.detail}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
