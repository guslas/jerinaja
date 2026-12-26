"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/services";

export default function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <div className="divide-y-2 divide-[#1F1A17] border-y-2 border-[#1F1A17]">
      {FAQS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-5">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="text-lg md:text-xl font-bold text-[#1F1A17]">
                {item.question}
              </span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#1F1A17] bg-[#FDBA4B] transition-transform duration-300 ${
                  isOpen ? "rotate-45 bg-[#FF7A2F]" : ""
                }`}
              >
                <Plus className="w-5 h-5" />
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100 mt-3"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-sm md:text-base text-[#1F1A17]/80 leading-relaxed max-w-3xl">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
