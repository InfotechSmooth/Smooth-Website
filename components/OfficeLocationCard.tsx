import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { officeInfo } from "@/lib/data";

// Use the office coordinates already configured in the previous Google Maps embed.
// The artwork is an illustration, not a navigational street map.
const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent("19.1909777,72.8306064");

export default function OfficeLocationCard() {
  return (
    <article className="group overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-[0_8px_28px_rgba(49,46,129,0.06)] transition-colors hover:border-indigo-300">
      <div className="relative isolate aspect-[16/8.5] overflow-hidden bg-[#eeebdf]">
        <Image
          src="/images/office-location-map.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 440px, (min-width: 640px) 650px, 100vw"
          className="object-cover opacity-90 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
          loading="lazy"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-br from-white/15 to-indigo-900/5" aria-hidden="true"/>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-indigo-800 text-white shadow-[0_5px_18px_rgba(49,46,129,0.2)]">
            <MapPin className="h-7 w-7" aria-hidden="true"/>
          </div>
          <span className="max-w-[90%] rounded-md border border-indigo-100 bg-white/95 px-3 py-1.5 text-center text-xs font-semibold text-indigo-900 shadow-sm">Malad West, Mumbai</span>
        </div>
        <span className="absolute bottom-3 right-3 rounded-md bg-white/95 px-2 py-1 text-[10px] font-medium text-slate-700">Illustrative map</span>
      </div>
      <div className="p-5 sm:p-6">
        <h2 className="font-heading text-xl font-bold tracking-tight text-slate-900">Smooth Infotech Pvt. Ltd.</h2>
        <address className="mt-2 text-sm not-italic leading-relaxed text-slate-600 sm:text-base">{officeInfo.address}</address>
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-lg border border-indigo-200 bg-white px-4 py-2.5 text-sm font-semibold text-indigo-800 transition-colors hover:border-indigo-700 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700" aria-label="Get directions to Smooth Infotech in Google Maps (opens in a new tab)">
          <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" aria-hidden="true"/>Get Directions</span><ArrowUpRight className="h-4 w-4" aria-hidden="true"/>
        </a>
      </div>
    </article>
  );
}
