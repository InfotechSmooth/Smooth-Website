import { webDevelopmentPath } from "@/lib/web-development";
import CookieSettings from "@/components/CookieSettings";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone } from "lucide-react";
import { navLinks, footerLinks, legalLinks, officeInfo, products, socialLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] surface-navy text-slate-400">
      <div className="container-page py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/genesis-emblem.png"
                alt="Smooth Infotech"
                width={30}
                height={30}
                className="h-[30px] w-[30px] object-contain"
              />
              <p className="font-heading text-[15px] font-bold tracking-tight text-white">
                SmoothInfotech
              </p>
            </div>
            <p className="mt-3 text-sm">
              Smart Technology. Seamless Payroll. Simplified HR.
            </p>
            <div className="mt-4 flex gap-4">
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-slate-300 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.558V9h3.556v11.452z" />
                </svg>
              </a>
              <a
                href={socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-slate-300 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a href={`mailto:${officeInfo.email}`} aria-label="Email" className="text-slate-300 hover:text-white">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Products</p>
            <ul className="mt-4 space-y-2 text-sm">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="hover:text-white">
                    {p.name}
                  </Link>
                </li>
              ))}
              <li><Link href="/products/smartquote" className="hover:text-white">SmartQuote <span className="text-xs">(coming soon)</span></Link></li>
            </ul>
            <p className="mt-6 text-sm font-semibold text-white">Trust</p>
            <ul className="mt-4 space-y-2 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Menu</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li><Link href={webDevelopmentPath} className="hover:text-white">Custom website development</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Contact</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2">
                <MapPin className="h-5 w-5 shrink-0" />
                <span>{officeInfo.address}</span>
              </li>
              <li className="flex gap-2">
                <Phone className="h-5 w-5 shrink-0" />
                <a href={officeInfo.phoneHref} className="hover:text-white">{officeInfo.phone}</a>
              </li>
              <li className="flex gap-2">
                <Mail className="h-5 w-5 shrink-0" />
                <a href={`mailto:${officeInfo.email}`} className="break-all hover:text-white">{officeInfo.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.06] pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Smooth Infotech Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <CookieSettings />
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
