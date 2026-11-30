"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface Props {
  isZh: boolean;
  onOpenImage: (src: string, caption: string) => void;
}

export function AboutGallerySection({ isZh, onOpenImage }: Props) {
  return (
    <section className="sec" id="hinh-anh">
      <div className="w">
        <ScrollReveal className="hd">
          <div>
            <div className="ey">
              <b>影像</b>
              {isZh ? "律所影像" : "Hình ảnh"}
            </div>
            <h2>
              {isZh
                ? "办公环境、团队与跨境交流"
                : "Văn phòng, con người và hoạt động"}
            </h2>
          </div>
          <p>
            {isZh
              ? "河内办公室风貌、中越交流活动及广西万益律师团队合影。"
              : "Hình ảnh văn phòng Hà Nội, hoạt động giao lưu Việt–Trung và tập thể luật sư Vạn Ích Quảng Tây."}
          </p>
        </ScrollReveal>

        <div className="gc">
          <figure className="ga">
            <img
              src="/images/office/catalogue_p1_xref49_1448x1086.jpeg"
              alt={
                isZh
                  ? "河内办公室前台"
                  : "Quầy lễ tân văn phòng Hà Nội"
              }
              onClick={() =>
                onOpenImage(
                  "/images/office/catalogue_p1_xref49_1448x1086.jpeg",
                  isZh
                    ? "广西万益（河内）律师事务所"
                    : "Văn phòng Vạn Ích tại Hà Nội"
                )
              }
            />
            <figcaption>
              {isZh ? "河内办公室" : "Văn phòng tại Hà Nội"}
            </figcaption>
          </figure>

          <figure className="gb">
            <img
              src="/images/network/network-exchange.jpg"
              alt={
                isZh ? "中越交流活动" : "Hoạt động giao lưu Việt–Trung"
              }
              onClick={() =>
                onOpenImage(
                  "/images/network/network-exchange.jpg",
                  isZh
                    ? "中越交流活动"
                    : "Hoạt động giao lưu Việt–Trung"
                )
              }
            />
            <figcaption>
              {isZh ? "中越交流" : "Giao lưu Việt–Trung"}
            </figcaption>
          </figure>

          <figure className="gcw">
            <img
              src="/images/office/tap-the-van-ich.png"
              alt={
                isZh
                  ? "广西万益律师事务所律师团队"
                  : "Tập thể luật sư Vạn Ích Quảng Tây"
              }
              onClick={() =>
                onOpenImage(
                  "/images/office/tap-the-van-ich.png",
                  isZh
                    ? "广西万益律师事务所律师团队"
                    : "Tập thể luật sư Vạn Ích Quảng Tây"
                )
              }
            />
            <figcaption>
              {isZh
                ? "广西万益律师事务所律师团队"
                : "Tập thể luật sư Vạn Ích Quảng Tây"}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
