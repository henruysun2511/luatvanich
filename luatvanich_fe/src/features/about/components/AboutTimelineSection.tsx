"use client";

import React from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface Props {
  isZh: boolean;
  onOpenImage: (src: string, caption: string) => void;
}

export function AboutTimelineSection({ isZh, onOpenImage }: Props) {
  return (
    <section className="sec" id="chang-duong">
      <div className="w">
        <ScrollReveal className="hd">
          <div>
            <div className="ey">
              <b>历程</b>
              {isZh ? "发展历程" : "Chặng đường"}
            </div>
            <h2>
              {isZh
                ? "近三十年深耕与重要荣誉里程碑"
                : "Gần ba mươi năm và những dấu mốc được ghi nhận"}
            </h2>
          </div>
          <p>
            {isZh
              ? "从总所设立到自治区级、国家级荣誉资质。点击奖牌照片查看大图。"
              : "Từ năm thành lập trụ sở chính đến các danh hiệu cấp khu tự trị và cấp quốc gia. Bấm vào ảnh bằng khen để xem rõ."}
          </p>
        </ScrollReveal>

        <ol className="zz">
          {/* 1996 */}
          <li className="zi">
            <div className="zl">
              <ScrollReveal className="zc" variant="fadeLeft">
                <h3>
                  {isZh ? "设立广西万益总所" : "Thành lập trụ sở chính"}
                </h3>
                <p>
                  {isZh
                    ? "广西万益律师事务所在广西南宁正式设立。"
                    : "Văn phòng Luật sư Vạn Ích Quảng Tây ra đời tại Nam Ninh, Quảng Tây."}
                </p>
              </ScrollReveal>
            </div>
            <div className="zy">
              <b>1996</b>
            </div>
            <div className="zr">
              <ScrollReveal className="zs" variant="fadeRight">
                <b>≈ 300</b>
                <span>
                  {isZh
                    ? "总所现有律师及专业人员"
                    : "luật sư và nhân sự chuyên môn tại trụ sở chính hiện nay"}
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
                    "/images/awards/bang-khen-pho-bien-phap-luat-toan-khu.jpeg",
                    isZh ? "全国优秀律师事务所 · 2005" : "Xuất sắc toàn quốc · 2005"
                  )
                }
              >
                <img
                  src="/images/awards/bang-khen-pho-bien-phap-luat-toan-khu.jpeg"
                  alt="Xuất sắc toàn quốc · 2005"
                />
                <span>
                  {isZh
                    ? "全国优秀律师事务所 · 2005"
                    : "Xuất sắc toàn quốc · 2005"}
                </span>
              </button>
            </div>
            <div className="zy">
              <b>2005</b>
            </div>
            <div className="zr">
              <ScrollReveal className="zc" variant="fadeRight">
                <h3>
                  {isZh
                    ? "全国优秀律师事务所"
                    : "Văn phòng luật sư xuất sắc toàn quốc"}
                </h3>
                <p>
                  {isZh
                    ? "荣获中华全国律师协会授予的“全国优秀律师事务所”称号。"
                    : "Được Hiệp hội Luật sư toàn quốc Trung Quốc trao danh hiệu."}
                </p>
              </ScrollReveal>
            </div>
          </li>

          {/* 2008-10 */}
          <li className="zi">
            <div className="zl">
              <ScrollReveal className="zc" variant="fadeLeft">
                <h3>
                  {isZh ? "广西优秀律师事务所" : "Xuất sắc tại Quảng Tây"}
                </h3>
                <p>
                  {isZh
                    ? "2008–2010年度自治区级优秀律所荣誉。"
                    : "Danh hiệu cấp khu tự trị giai đoạn 2008–2010."}
                </p>
              </ScrollReveal>
            </div>
            <div className="zy sm">
              <b>2008–10</b>
            </div>
            <div className="zr">
              <button
                type="button"
                className="pol"
                style={{ "--r": "2deg" } as React.CSSProperties}
                onClick={() =>
                  onOpenImage(
                    "/images/awards/danh-hieu-luat-su-xuat-sac-sung-ta.jpeg",
                    isZh
                      ? "广西优秀律师事务所 · 2008–10"
                      : "Xuất sắc tại Quảng Tây · 2008–10"
                  )
                }
              >
                <img
                  src="/images/awards/danh-hieu-luat-su-xuat-sac-sung-ta.jpeg"
                  alt="Xuất sắc tại Quảng Tây · 2008–10"
                />
                <span>
                  {isZh
                    ? "广西优秀律师事务所 · 2008–10"
                    : "Xuất sắc tại Quảng Tây · 2008–10"}
                </span>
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
                    "/images/awards/chung-nhan-dang-vien-xuat-sac.jpeg",
                    isZh ? "全国优秀律师事务所 · 2011" : "Xuất sắc toàn quốc · 2011"
                  )
                }
              >
                <img
                  src="/images/awards/chung-nhan-dang-vien-xuat-sac.jpeg"
                  alt="Xuất sắc toàn quốc · 2011"
                />
                <span>
                  {isZh
                    ? "全国优秀律师事务所 · 2011"
                    : "Xuất sắc toàn quốc · 2011"}
                </span>
              </button>
            </div>
            <div className="zy">
              <b>2011</b>
            </div>
            <div className="zr">
              <ScrollReveal className="zc" variant="fadeRight">
                <h3>
                  {isZh
                    ? "再次获评全国优秀律师事务所"
                    : "Xuất sắc toàn quốc lần nữa"}
                </h3>
                <p>
                  {isZh
                    ? "持续获得中华全国律师协会高度认可。"
                    : "Tiếp tục được Hiệp hội Luật sư toàn quốc Trung Quốc ghi nhận."}
                </p>
              </ScrollReveal>
            </div>
          </li>

          {/* 2019 */}
          <li className="zi">
            <div className="zl">
              <ScrollReveal className="zc" variant="fadeLeft">
                <h3>
                  {isZh
                    ? "全国公共法律服务工作先进集体"
                    : "Tập thể tiên tiến về dịch vụ pháp luật công"}
                </h3>
                <p>
                  {isZh
                    ? "由中华人民共和国司法部授予。"
                    : "Do Bộ Tư pháp Trung Quốc trao tặng."}
                </p>
              </ScrollReveal>
            </div>
            <div className="zy">
              <b>2019</b>
            </div>
            <div className="zr">
              <button
                type="button"
                className="pol"
                style={{ "--r": "2deg" } as React.CSSProperties}
                onClick={() =>
                  onOpenImage(
                    "/images/awards/bang-khen-doan-luat-su-quang-tay.jpeg",
                    isZh
                      ? "公共法律服务先进集体 · 2019"
                      : "Dịch vụ pháp luật công · 2019"
                  )
                }
              >
                <img
                  src="/images/awards/bang-khen-doan-luat-su-quang-tay.jpeg"
                  alt="Dịch vụ pháp luật công · 2019"
                />
                <span>
                  {isZh
                    ? "公共法律服务先进集体 · 2019"
                    : "Dịch vụ pháp luật công · 2019"}
                </span>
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
                    "/images/awards/bang-khen-bo-tu-phap-trung-quoc.jpeg",
                    isZh ? "全国文明单位 · 2020" : "Văn minh · 2020"
                  )
                }
              >
                <img
                  src="/images/awards/bang-khen-bo-tu-phap-trung-quoc.jpeg"
                  alt="Văn minh · 2020"
                />
                <span>
                  {isZh ? "全国文明单位 · 2020" : "Văn minh · 2020"}
                </span>
              </button>
            </div>
            <div className="zy">
              <b>2020</b>
            </div>
            <div className="zr">
              <ScrollReveal className="zc" variant="fadeRight">
                <h3>
                  {isZh ? "全国文明单位" : "Đơn vị văn minh toàn quốc"}
                </h3>
                <p>
                  {isZh
                    ? "由中央精神文明建设指导委员会授予。"
                    : "Danh hiệu do ban chỉ đạo xây dựng văn minh tinh thần cấp trung ương trao tặng."}
                </p>
              </ScrollReveal>
            </div>
          </li>

          {/* 2023 */}
          <li className="zi">
            <div className="zl">
              <ScrollReveal className="zc" variant="fadeLeft">
                <h3>
                  {isZh
                    ? "再次获评公共法律服务先进集体"
                    : "Tiếp tục là tập thể tiên tiến"}
                </h3>
                <p>
                  {isZh
                    ? "第二次获得中华人民共和国司法部表彰。"
                    : "Lần thứ hai được Bộ Tư pháp Trung Quốc ghi nhận về dịch vụ pháp luật công."}
                </p>
              </ScrollReveal>
            </div>
            <div className="zy">
              <b>2023</b>
            </div>
            <div className="zr">
              <button
                type="button"
                className="pol"
                style={{ "--r": "2deg" } as React.CSSProperties}
                onClick={() =>
                  onOpenImage(
                    "/images/awards/bang-khen-dang-bo-quang-tay.jpeg",
                    isZh
                      ? "公共法律服务先进集体 · 2023"
                      : "Dịch vụ pháp luật công · 2023"
                  )
                }
              >
                <img
                  src="/images/awards/bang-khen-dang-bo-quang-tay.jpeg"
                  alt="Dịch vụ pháp luật công · 2023"
                />
                <span>
                  {isZh
                    ? "公共法律服务先进集体 · 2023"
                    : "Dịch vụ pháp luật công · 2023"}
                </span>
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
                    "/images/office/catalogue_p1_xref49_1448x1086.jpeg",
                    isZh
                      ? "广西万益（河内）律师事务所"
                      : "Văn phòng Vạn Ích tại Hà Nội"
                  )
                }
              >
                <img
                  src="/images/office/catalogue_p1_xref49_1448x1086.jpeg"
                  alt="Văn phòng Vạn Ích tại Hà Nội"
                />
                <span>
                  {isZh
                    ? "广西万益（河内）律师事务所"
                    : "Văn phòng Vạn Ích tại Hà Nội"}
                </span>
              </button>
            </div>
            <div className="zy sm">
              <b>{isZh ? "河内" : "Hà Nội"}</b>
            </div>
            <div className="zr">
              <ScrollReveal className="zc" variant="fadeRight">
                <h3>
                  {isZh ? "拓展越南河内分所" : "Mở rộng sang Việt Nam"}
                </h3>
                <p>
                  {isZh
                    ? "河内分所已完成中国司法部备案并获越南司法部批准设立，联合越南本土持证律师，为客户提供中越双语法律服务。"
                    : "Chi nhánh Hà Nội hoàn tất thủ tục lưu hồ sơ tại Bộ Tư pháp Trung Quốc, được Bộ Tư pháp Việt Nam chấp thuận thành lập và phối hợp với luật sư có giấy phép hành nghề tại Việt Nam để phục vụ khách hàng bằng tiếng Việt và tiếng Trung."}
                </p>
              </ScrollReveal>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
