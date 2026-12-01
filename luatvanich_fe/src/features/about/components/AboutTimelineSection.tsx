"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useSiteSetting } from "@/features/site-settings";

interface Props {
  isZh: boolean;
  onOpenImage: (src: string, caption: string) => void;
}

export function AboutTimelineSection({ isZh, onOpenImage }: Props) {
  const ABOUT_TIMELINE = useSiteSetting("about_timeline");
  const m = ABOUT_TIMELINE.milestones;

  return (
    <section className="sec" id="chang-duong">
      <div className="w">
        <ScrollReveal className="hd">
          <div>
            <div className="ey">
              <b>{ABOUT_TIMELINE.eyebrow.hanzi}</b>
              {isZh ? ABOUT_TIMELINE.eyebrow.zh : ABOUT_TIMELINE.eyebrow.vi}
            </div>
            <h2>
              {isZh ? ABOUT_TIMELINE.title.zh : ABOUT_TIMELINE.title.vi}
            </h2>
          </div>
          <p>
            {isZh ? ABOUT_TIMELINE.subtitle.zh : ABOUT_TIMELINE.subtitle.vi}
          </p>
        </ScrollReveal>

        <ol className="zz">
          {/* 1996 */}
          <li className="zi">
            <div className="zl">
              <ScrollReveal className="zc" variant="fadeLeft">
                <h3>
                  {isZh ? m.m1996.title.zh : m.m1996.title.vi}
                </h3>
                <p>{isZh ? m.m1996.desc.zh : m.m1996.desc.vi}</p>
              </ScrollReveal>
            </div>
            <div className="zy">
              <b>{m.m1996.year}</b>
            </div>
            <div className="zr">
              <ScrollReveal className="zs" variant="fadeRight">
                <b>{m.m1996.statNum}</b>
                <span>
                  {isZh ? m.m1996.statDesc.zh : m.m1996.statDesc.vi}
                </span>
              </ScrollReveal>
            </div>
          </li>

          {/* 2005 */}
          <li className="zi">
            <div className="zl">
              <button
                type="button"
                className="pol"
                style={{ "--r": "-2deg" } as React.CSSProperties}
                onClick={() =>
                  onOpenImage(
                    m.m2005.image,
                    isZh ? m.m2005.caption.zh : m.m2005.caption.vi
                  )
                }
              >
                <img src={m.m2005.image} alt={m.m2005.caption.vi} />
                <span>{isZh ? m.m2005.caption.zh : m.m2005.caption.vi}</span>
              </button>
            </div>
            <div className="zy">
              <b>{m.m2005.year}</b>
            </div>
            <div className="zr">
              <ScrollReveal className="zc" variant="fadeRight">
                <h3>{isZh ? m.m2005.title.zh : m.m2005.title.vi}</h3>
                <p>{isZh ? m.m2005.desc.zh : m.m2005.desc.vi}</p>
              </ScrollReveal>
            </div>
          </li>

          {/* 2008-10 */}
          <li className="zi">
            <div className="zl">
              <ScrollReveal className="zc" variant="fadeLeft">
                <h3>{isZh ? m.m2008.title.zh : m.m2008.title.vi}</h3>
                <p>{isZh ? m.m2008.desc.zh : m.m2008.desc.vi}</p>
              </ScrollReveal>
            </div>
            <div className="zy sm">
              <b>{m.m2008.year}</b>
            </div>
            <div className="zr">
              <button
                type="button"
                className="pol"
                style={{ "--r": "2deg" } as React.CSSProperties}
                onClick={() =>
                  onOpenImage(
                    m.m2008.image,
                    isZh ? m.m2008.caption.zh : m.m2008.caption.vi
                  )
                }
              >
                <img src={m.m2008.image} alt={m.m2008.caption.vi} />
                <span>{isZh ? m.m2008.caption.zh : m.m2008.caption.vi}</span>
              </button>
            </div>
          </li>

          {/* 2011 */}
          <li className="zi">
            <div className="zl">
              <button
                type="button"
                className="pol"
                style={{ "--r": "-2deg" } as React.CSSProperties}
                onClick={() =>
                  onOpenImage(
                    m.m2011.image,
                    isZh ? m.m2011.caption.zh : m.m2011.caption.vi
                  )
                }
              >
                <img src={m.m2011.image} alt={m.m2011.caption.vi} />
                <span>{isZh ? m.m2011.caption.zh : m.m2011.caption.vi}</span>
              </button>
            </div>
            <div className="zy">
              <b>{m.m2011.year}</b>
            </div>
            <div className="zr">
              <ScrollReveal className="zc" variant="fadeRight">
                <h3>{isZh ? m.m2011.title.zh : m.m2011.title.vi}</h3>
                <p>{isZh ? m.m2011.desc.zh : m.m2011.desc.vi}</p>
              </ScrollReveal>
            </div>
          </li>

          {/* 2019 */}
          <li className="zi">
            <div className="zl">
              <ScrollReveal className="zc" variant="fadeLeft">
                <h3>{isZh ? m.m2019.title.zh : m.m2019.title.vi}</h3>
                <p>{isZh ? m.m2019.desc.zh : m.m2019.desc.vi}</p>
              </ScrollReveal>
            </div>
            <div className="zy">
              <b>{m.m2019.year}</b>
            </div>
            <div className="zr">
              <button
                type="button"
                className="pol"
                style={{ "--r": "2deg" } as React.CSSProperties}
                onClick={() =>
                  onOpenImage(
                    m.m2019.image,
                    isZh ? m.m2019.caption.zh : m.m2019.caption.vi
                  )
                }
              >
                <img src={m.m2019.image} alt={m.m2019.caption.vi} />
                <span>{isZh ? m.m2019.caption.zh : m.m2019.caption.vi}</span>
              </button>
            </div>
          </li>

          {/* 2020 */}
          <li className="zi">
            <div className="zl">
              <button
                type="button"
                className="pol"
                style={{ "--r": "-2deg" } as React.CSSProperties}
                onClick={() =>
                  onOpenImage(
                    m.m2020.image,
                    isZh ? m.m2020.caption.zh : m.m2020.caption.vi
                  )
                }
              >
                <img src={m.m2020.image} alt={m.m2020.caption.vi} />
                <span>{isZh ? m.m2020.caption.zh : m.m2020.caption.vi}</span>
              </button>
            </div>
            <div className="zy">
              <b>{m.m2020.year}</b>
            </div>
            <div className="zr">
              <ScrollReveal className="zc" variant="fadeRight">
                <h3>{isZh ? m.m2020.title.zh : m.m2020.title.vi}</h3>
                <p>{isZh ? m.m2020.desc.zh : m.m2020.desc.vi}</p>
              </ScrollReveal>
            </div>
          </li>

          {/* 2023 */}
          <li className="zi">
            <div className="zl">
              <ScrollReveal className="zc" variant="fadeLeft">
                <h3>{isZh ? m.m2023.title.zh : m.m2023.title.vi}</h3>
                <p>{isZh ? m.m2023.desc.zh : m.m2023.desc.vi}</p>
              </ScrollReveal>
            </div>
            <div className="zy">
              <b>{m.m2023.year}</b>
            </div>
            <div className="zr">
              <button
                type="button"
                className="pol"
                style={{ "--r": "2deg" } as React.CSSProperties}
                onClick={() =>
                  onOpenImage(
                    m.m2023.image,
                    isZh ? m.m2023.caption.zh : m.m2023.caption.vi
                  )
                }
              >
                <img src={m.m2023.image} alt={m.m2023.caption.vi} />
                <span>{isZh ? m.m2023.caption.zh : m.m2023.caption.vi}</span>
              </button>
            </div>
          </li>

          {/* Hà Nội */}
          <li className="zi nw">
            <div className="zl">
              <button
                type="button"
                className="pol"
                style={{ "--r": "-2deg" } as React.CSSProperties}
                onClick={() =>
                  onOpenImage(
                    m.hanoi.image,
                    isZh ? m.hanoi.caption.zh : m.hanoi.caption.vi
                  )
                }
              >
                <img src={m.hanoi.image} alt={m.hanoi.caption.vi} />
                <span>{isZh ? m.hanoi.caption.zh : m.hanoi.caption.vi}</span>
              </button>
            </div>
            <div className="zy sm">
              <b>{isZh ? m.hanoi.year.zh : m.hanoi.year.vi}</b>
            </div>
            <div className="zr">
              <ScrollReveal className="zc" variant="fadeRight">
                <h3>{isZh ? m.hanoi.title.zh : m.hanoi.title.vi}</h3>
                <p>{isZh ? m.hanoi.desc.zh : m.hanoi.desc.vi}</p>
              </ScrollReveal>
            </div>
          </li>

          {/* Các mốc bổ sung do Admin thêm */}
          {(ABOUT_TIMELINE.extraMilestones || []).map((extra, idx) => {
            const isEven = idx % 2 === 0;
            const yearLabel = isZh ? extra.year.zh : extra.year.vi;
            const titleLabel = isZh ? extra.title.zh : extra.title.vi;
            const descLabel = isZh ? extra.desc.zh : extra.desc.vi;
            const captionLabel = isZh ? extra.caption.zh : extra.caption.vi;

            const cardNode = (
              <ScrollReveal className="zc" variant={isEven ? "fadeLeft" : "fadeRight"}>
                <h3>{titleLabel}</h3>
                <p>{descLabel}</p>
              </ScrollReveal>
            );

            const imageNode = extra.image ? (
              <button
                type="button"
                className="pol"
                style={{ "--r": isEven ? "2deg" : "-2deg" } as React.CSSProperties}
                onClick={() => onOpenImage(extra.image, captionLabel)}
              >
                <img src={extra.image} alt={captionLabel} />
                <span>{captionLabel}</span>
              </button>
            ) : null;

            return (
              <li key={extra.id || idx} className="zi">
                <div className="zl">{isEven ? cardNode : imageNode}</div>
                <div className="zy">
                  <b>{yearLabel}</b>
                </div>
                <div className="zr">{isEven ? imageNode : cardNode}</div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
