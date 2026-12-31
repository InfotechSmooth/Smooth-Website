import Image from "next/image";
import ClientRing, { type RingClient } from "./ClientRing";

const featuredClients: RingClient[] = [
  { slug: "sora-shipping", name: "Sora Shipping and Logistics Pvt. Ltd." },
  { slug: "blue-marlin", name: "Blue Marlin" },
  { slug: "aurochem", name: "Aurochem" },
  { slug: "sai-palace-hotels", name: "Sai Palace Hotels" },
  { slug: "jankidevi-public-school", name: "Jankidevi Public School", extension: "webp" },
  { slug: "tristar", name: "TriStar", extension: "webp" },
];

const clients: RingClient[] = [
  ...featuredClients,
  { slug: "the-leela", name: "The Leela Palaces, Hotels & Resorts" },
  { slug: "fugro", name: "Fugro" },
  { slug: "manba-finance", name: "Manba Finance" },
  { slug: "radium-creation", name: "Radium Creation Ltd." },
  { slug: "ebco", name: "Ebco" },
  { slug: "svit", name: "Sardar Patel Institute of Technology" },
  { slug: "radcom-packaging", name: "Radcom Packaging Pvt. Ltd." },
  { slug: "sasha-integrated-services", name: "Sasha Integrated Services Pvt. Ltd." },
  { slug: "jay-precision-products", name: "Jay Precision Products India Pvt. Ltd." },
  { slug: "techfm", name: "TechFM" },
  { slug: "storia", name: "Storia" },
  { slug: "titbit", name: "Tit-Bit" },
  { slug: "gopal-ice-cream", name: "Gopal Ice Cream" },
  { slug: "ak-building-bonds", name: "A.K. Building Bonds" },
  { slug: "orient-press", name: "Orient Press Limited" },
  { slug: "duarz-hr-services", name: "Duarz HR Services" },
  { slug: "lp", name: "LP" },
  { slug: "creative", name: "Creative" },
];

function LogoTile({ client }: { client: RingClient }) {
  return (
    <div
      className="flex h-16 w-36 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-white logo-white px-4 grayscale transition-all duration-150 hover:grayscale-0"
      title={client.name}
    >
      <Image
        src={`/client-logos/${client.slug}.${client.extension ?? "png"}`}
        alt={client.name}
        width={140}
        height={56}
        className="max-h-12 max-w-full w-auto object-contain"
      />
    </div>
  );
}

export default function ClientLogos() {
  return (
    <div>
      <div className="mb-12 text-center">
        <p className="eyebrow justify-center">Our clients</p>
        <h2 className="mt-3 text-display-md">Trusted by leading businesses</h2>
      </div>
    <ClientRing clients={clients}>
      <div>
        <p className="text-center text-xs font-semibold text-slate-600">
          Trusted by businesses across industries
        </p>
        <div className="group mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <div className="flex w-max gap-6 animate-marquee group-hover:[animation-play-state:paused]">
            {[...clients, ...clients].map((client, i) => (
              <LogoTile key={`${client.slug}-${i}`} client={client} />
            ))}
          </div>
        </div>
      </div>
    </ClientRing>
    </div>
  );
}
