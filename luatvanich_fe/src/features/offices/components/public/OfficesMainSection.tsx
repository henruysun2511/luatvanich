"use client";

import React, { useState, useEffect } from "react";
import { usePublicOffices } from "../../queries/useOfficesQuery";
import { OfficesFilterBar } from "./OfficesFilterBar";
import { OfficesListSection } from "./OfficesListSection";
import { CardGridSkeleton } from "@/components/ui/loading-skeleton";

interface OfficesMainSectionProps {
  lang: string;
}

export function OfficesMainSection({ lang }: OfficesMainSectionProps) {
  const [selectedCountry, setSelectedCountry] = useState<"all" | "vn" | "cn">("all");
  const [activeOfficeId, setActiveOfficeId] = useState<string | undefined>();

  const { data: offices = [], isLoading } = usePublicOffices(lang);

  // Intersection Observer để highlight pill khi scroll đến văn phòng tương ứng
  useEffect(() => {
    if (!offices.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace("o-", "");
            const found = offices.find((o) => o.code === id);
            if (found) {
              setActiveOfficeId(found.id);
            }
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    offices.forEach((of) => {
      const el = document.getElementById(`o-${of.code}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [offices]);

  if (isLoading) {
    return (
      <div className="py-16 max-w-[1180px] mx-auto px-6 sm:px-10">
        <CardGridSkeleton count={2} cols={2} />
      </div>
    );
  }

  return (
    <>
      <OfficesFilterBar
        lang={lang}
        selectedCountry={selectedCountry}
        onSelectCountry={setSelectedCountry}
        offices={offices}
        activeOfficeId={activeOfficeId}
      />
      <OfficesListSection
        lang={lang}
        offices={offices}
        selectedCountry={selectedCountry}
      />
    </>
  );
}
