import { appLinks } from "@/lib/data";

export default function AppStoreBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <a
        href={appLinks.ios}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 rounded-xl bg-[#0b1220] border border-white/15 px-5 py-3 text-white transition hover:bg-[#162036]"
      >
        <svg viewBox="0 0 384 512" className="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141 4 184.8 4 273.9c0 26.2 4.8 53.3 14.4 81.2 12.8 37.1 59 128.1 107.2 126.6 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-83.5 102.6-120.7-65.2-30.7-61.7-90-61.7-92.3zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
        </svg>
        <span className="text-left">
          <span className="block text-[10px] leading-none text-slate-300">Download on the</span>
          <span className="block text-lg font-semibold leading-tight">App Store</span>
        </span>
      </a>
      <a
        href={appLinks.googlePlay}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 rounded-xl bg-[#0b1220] border border-white/15 px-5 py-3 text-white transition hover:bg-[#162036]"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M4.5 2.75a1.5 1.5 0 0 0-.75 1.3v15.9a1.5 1.5 0 0 0 .75 1.3l.13.07 9.02-9.02v-.6L4.63 2.68l-.13.07Z" />
          <path d="M16.8 14.4l-2.93-2.93v-.6l2.93-2.93 6.24 3.55c.55.31.55 1.05 0 1.36l-6.24 3.55Z" />
        </svg>
        <span className="text-left">
          <span className="block text-[10px] leading-none text-slate-300">GET IT ON</span>
          <span className="block text-lg font-semibold leading-tight">Google Play</span>
        </span>
      </a>
    </div>
  );
}
