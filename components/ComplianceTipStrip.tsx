"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { complianceTips } from "@/lib/data";

export default function ComplianceTipStrip() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % complianceTips.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="border-y border-blue-100 bg-blue-50">
      <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-6 py-3.5 sm:flex-row sm:items-center sm:gap-3 lg:px-8">
        <div className="flex shrink-0 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100">
            <Lightbulb className="h-4 w-4 text-blue-600" />
          </span>
          <p className="text-xs font-semibold text-blue-600">
            Did you know?
          </p>
        </div>
        <div className="relative min-h-[2.5rem] flex-1 overflow-hidden sm:min-h-5">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute inset-0 text-sm text-slate-600 sm:truncate"
            >
              {complianceTips[index]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
