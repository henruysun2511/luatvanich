"use client";

import React from "react";
import { OFFICES_PAGE } from "@/constants/offices.constants";

interface OfficesMetricsSectionProps {
  lang: string;
}

export function OfficesMetricsSection({ lang }: OfficesMetricsSectionProps) {
  const isZh = lang === "zh-CN";

  return (
    <section className="of-mi">
      <div className="w">
        <div className="of-mi-g">
          {OFFICES_PAGE.metrics.map((m, i) => (
            <div key={i}>
              <b>{m.value}</b>
              <span>{isZh ? m.label.zh : m.label.vi}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
