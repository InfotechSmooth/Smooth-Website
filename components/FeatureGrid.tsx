"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Product } from "@/lib/data";
import { highlightIcons } from "@/lib/icons";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const tile = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function FeatureGrid({ product, heading }: { product: Product; heading?: string }) {
  if (!product.highlights || product.highlights.length === 0) return null;

  return (
    <section className="bg-white section-y">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Product depth</p>
          <h2 className="mt-3 text-display-md">
            {heading ?? `Everything ${product.name} handles for you`}
          </h2>
        </div>

        {product.badges && product.badges.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {product.badges.map((badge) => (
              <span key={badge} className="tag border-blue-100 bg-blue-50 font-semibold text-blue-700">
                {badge}
              </span>
            ))}
          </div>
        )}

        <motion.div
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {product.highlights.map((highlight) => {
            const Icon = highlightIcons[highlight.icon];
            return (
              <motion.div
                key={highlight.title}
                variants={tile}
                className="card card-hover bg-slate-50 hover:bg-white"
              >
                <div className="icon-tile">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-[15px] font-bold tracking-tight text-slate-900">
                  {highlight.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{highlight.description}</p>
                {highlight.bullets && highlight.bullets.length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t border-slate-200 pt-4">
                    {highlight.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-xs leading-relaxed text-slate-500">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
