"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useAdminLegalServiceDetail } from "../queries/useServiceQuery";
import {
  Briefcase,
  Layers,
  Globe,
  Edit2,
  Loader2,
  Star,
  ExternalLink,
  Calendar,
} from "lucide-react";

interface ServiceDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  serviceId?: string | null;
  onEdit?: () => void;
}

export function ServiceDetailDialog({
  open,
  onOpenChange,
  serviceId,
  onEdit,
}: ServiceDetailDialogProps) {
  const [activeTab, setActiveTab] = useState<"vi" | "zh-CN">("vi");
  const { data: service, isLoading } = useAdminLegalServiceDetail(
    open && serviceId ? serviceId : "",
  );

  const vi = service?.translations?.find((t) => t.languageCode === "vi");
  const zh = service?.translations?.find((t) => t.languageCode === "zh-CN");
  const currentTrans = activeTab === "vi" ? vi : zh;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] sm:max-w-4xl lg:max-w-5xl max-h-[90vh] flex flex-col p-0 gap-0 overflow-hidden">
        {/* Header */}
        <DialogHeader className="p-6 pb-4 border-b border-vanich-line bg-vanich-paper shrink-0">
          <div className="flex items-center justify-between gap-3 mr-6">
            <div className="flex items-center gap-2 flex-wrap">
              <DialogTitle className="text-base font-semibold">
                Chi tiết dịch vụ pháp lý
              </DialogTitle>
              {service && (
                <Badge
                  variant="outline"
                  className={
                    service.status === "published"
                      ? "bg-emerald-500/10 text-emerald-600 border-emerald-300 text-xs"
                      : "bg-amber-500/10 text-amber-600 border-amber-300 text-xs"
                  }
                >
                  {service.status === "published" ? "Đang hiển thị" : "Bản nháp"}
                </Badge>
              )}
              {service?.isFeatured && (
                <Badge variant="outline" className="gap-1 bg-amber-500/10 text-amber-600 border-amber-300 text-xs">
                  <Star className="size-3 fill-amber-500 text-amber-500" /> Nổi bật
                </Badge>
              )}
              {service?.hanziBadge && (
                <Badge variant="outline" className="border-vanich-gold text-[#8a1c14] bg-vanich-paper font-serif text-xs font-bold px-2">
                  Chữ Hán: {service.hanziBadge}
                </Badge>
              )}
            </div>

            {service && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
                <Calendar className="size-3.5" />{" "}
                {new Date(service.createdAt).toLocaleDateString("vi-VN")}
              </span>
            )}
          </div>

          {service?.practiceArea?.name && (
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
              <Layers className="size-3 text-muted-foreground" />
              Lĩnh vực trực thuộc: <strong className="text-foreground">{service.practiceArea.name}</strong>
            </p>
          )}
        </DialogHeader>

        {/* Nội dung chi tiết cuộn được */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {isLoading ? (
            <div className="py-12 flex flex-col items-center justify-center text-muted-foreground gap-2 text-sm">
              <Loader2 className="size-6 animate-spin text-primary" />
              Đang tải nội dung dịch vụ...
            </div>
          ) : !service ? (
            <div className="py-12 text-center text-muted-foreground text-sm">
              Không tìm thấy thông tin dịch vụ.
            </div>
          ) : (
            <>
              {/* Ảnh bìa */}
              {service.coverImageUrl ? (
                <div className="relative aspect-video w-full rounded-none overflow-hidden border border-vanich-line bg-vanich-paper max-h-56">
                  <Image
                    src={service.coverImageUrl}
                    alt={vi?.title || "Cover"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 640px"
                  />
                </div>
              ) : (
                <div className="aspect-video w-full max-h-36 rounded-none border border-dashed border-vanich-line flex flex-col items-center justify-center text-muted-foreground/60 gap-1 bg-vanich-paper">
                  <Briefcase className="size-6" />
                  <span className="text-xs">Chưa có ảnh bìa dịch vụ</span>
                </div>
              )}

              {/* Thẻ thông số dịch vụ */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 border border-vanich-line bg-vanich-paper">
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground block">Thời gian</span>
                  <strong className="text-xs text-foreground">{service.durationEstimate || "—"}</strong>
                </div>
                <div className="p-3 border border-vanich-line bg-vanich-paper">
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground block">Hình thức phí</span>
                  <strong className="text-xs text-foreground">{service.billingType || "—"}</strong>
                </div>
                <div className="p-3 border border-vanich-line bg-vanich-paper">
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground block">Ngôn ngữ</span>
                  <strong className="text-xs text-foreground">{service.supportedLanguages || "—"}</strong>
                </div>
                <div className="p-3 border border-vanich-line bg-vanich-paper">
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground block">Ngành trọng điểm</span>
                  <strong className="text-xs text-foreground truncate block">
                    {service.keyIndustries?.length ? service.keyIndustries.join(", ") : "—"}
                  </strong>
                </div>
              </div>

              {/* Tab song ngữ */}
              <Tabs
                value={activeTab}
                onValueChange={(val) => setActiveTab(val as "vi" | "zh-CN")}
                className="w-full"
              >
                <div className="flex items-center justify-between border-b border-vanich-line pb-2 mb-4">
                  <TabsList className="h-8">
                    <TabsTrigger value="vi" className="text-xs gap-1.5 px-3">
                      <Globe className="size-3.5 text-blue-500" /> Tiếng Việt
                      {vi?.isComplete && (
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                      )}
                    </TabsTrigger>
                    <TabsTrigger value="zh-CN" className="text-xs gap-1.5 px-3 font-serif">
                      <Globe className="size-3.5 text-red-500" /> 中文 (Tiếng Trung)
                      {zh?.isComplete && (
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                      )}
                    </TabsTrigger>
                  </TabsList>

                  {currentTrans?.slug && (
                    <span className="text-xs font-mono text-muted-foreground truncate max-w-[240px]">
                      /{currentTrans.slug}
                    </span>
                  )}
                </div>

                <TabsContent value={activeTab} className="space-y-4 m-0">
                  {currentTrans ? (
                    <>
                      {/* Tiêu đề */}
                      <div className="flex items-center justify-between gap-3">
                        <h2 className="text-lg font-bold text-foreground leading-snug">
                          {currentTrans.title}
                        </h2>
                        {service.hanziBadge && (
                          <div className="shrink-0 size-9 rounded-none border border-vanich-gold/50 bg-vanich-paper flex items-center justify-center font-serif text-lg font-bold text-[#8a1c14] shadow-sm">
                            {service.hanziBadge}
                          </div>
                        )}
                      </div>

                      {/* Tóm tắt */}
                      {currentTrans.excerpt && (
                        <div className="p-3.5 rounded-none bg-vanich-paper border-l-4 border-primary text-xs text-foreground/90 italic leading-relaxed">
                          {currentTrans.excerpt}
                        </div>
                      )}

                      {/* Nội dung Rich HTML */}
                      {currentTrans.contentHtml ? (
                        <div className="border border-vanich-line/80 rounded-none p-5 bg-vanich-paper-bright">
                          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                            Nội dung chi tiết dịch vụ
                          </h4>
                          <div
                            className="prose prose-sm dark:prose-invert max-w-none text-xs leading-relaxed overflow-x-auto"
                            dangerouslySetInnerHTML={{ __html: currentTrans.contentHtml }}
                          />
                        </div>
                      ) : (
                        <div className="p-4 text-center text-xs text-muted-foreground border border-dashed rounded-none">
                          Chưa có bài viết chi tiết cho ngôn ngữ này.
                        </div>
                      )}

                      {/* Tình huống cần dịch vụ */}
                      {currentTrans.whenNeededCases && currentTrans.whenNeededCases.length > 0 && (
                        <div className="border border-vanich-line p-4 bg-white space-y-2">
                          <h4 className="text-xs font-semibold text-vanich-red uppercase tracking-wider">
                            Bạn cần dịch vụ này khi
                          </h4>
                          <ul className="list-disc pl-5 space-y-1 text-xs text-foreground/90">
                            {currentTrans.whenNeededCases.map((c, idx) => (
                              <li key={idx}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Phạm vi công việc */}
                      {currentTrans.scopeItems && currentTrans.scopeItems.length > 0 && (
                        <div className="border border-vanich-line p-4 bg-white space-y-3">
                          <h4 className="text-xs font-semibold text-vanich-red uppercase tracking-wider">
                            Phạm vi công việc ({currentTrans.scopeItems.length})
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {currentTrans.scopeItems.map((item, idx) => (
                              <div key={idx} className="p-2.5 border border-vanich-line bg-vanich-paper/30 text-xs">
                                <div className="font-semibold text-foreground flex items-center gap-1.5">
                                  {item.hanzi && <span className="font-hanzi text-vanich-red">{item.hanzi}</span>}
                                  <span>{item.title}</span>
                                </div>
                                <p className="text-muted-foreground mt-1 mb-0">{item.desc}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Ví dụ đối chiếu song ngữ */}
                      {currentTrans.comparisonExample && (
                        <div className="border border-vanich-line bg-white overflow-hidden">
                          <div className="px-4 py-2.5 bg-vanich-paper border-b border-vanich-line flex items-center justify-between">
                            <h4 className="text-xs font-semibold text-vanich-red uppercase tracking-wider m-0">
                              Ví dụ đối chiếu song ngữ
                            </h4>
                            {currentTrans.comparisonExample.title && (
                              <span className="text-xs text-muted-foreground">{currentTrans.comparisonExample.title}</span>
                            )}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 text-xs">
                            <div className="p-3 space-y-1">
                              <div className="font-semibold text-foreground">
                                {currentTrans.comparisonExample.viTerm}{" "}
                                <span className="text-muted-foreground font-normal">({currentTrans.comparisonExample.viClause})</span>
                              </div>
                              <div
                                className="text-muted-foreground [&_mark]:bg-red-100 [&_mark]:text-red-800 [&_mark]:px-1"
                                dangerouslySetInnerHTML={{ __html: currentTrans.comparisonExample.viContent }}
                              />
                            </div>
                            <div className="p-3 space-y-1 border-t sm:border-t-0 sm:border-l border-vanich-line bg-vanich-paper/30">
                              <div className="font-semibold text-foreground">
                                {currentTrans.comparisonExample.zhTerm}{" "}
                                <span className="text-muted-foreground font-normal">({currentTrans.comparisonExample.zhClause})</span>
                              </div>
                              <div
                                className="text-muted-foreground [&_mark]:bg-red-100 [&_mark]:text-red-800 [&_mark]:px-1"
                                dangerouslySetInnerHTML={{ __html: currentTrans.comparisonExample.zhContent }}
                              />
                            </div>
                          </div>
                          <div className="bg-vanich-red text-white px-3 py-2 text-xs flex gap-2 items-center">
                            <span className="font-semibold uppercase border border-white/50 px-1.5 py-0.5 text-[10px]">
                              {currentTrans.comparisonExample.flagLabel || "Lệch"}
                            </span>
                            <span>{currentTrans.comparisonExample.flagContent}</span>
                          </div>
                        </div>
                      )}

                      {/* Quy trình */}
                      {currentTrans.processSteps && currentTrans.processSteps.length > 0 && (
                        <div className="border border-vanich-line p-4 bg-white space-y-2.5">
                          <h4 className="text-xs font-semibold text-vanich-red uppercase tracking-wider">
                            Quy trình thực hiện ({currentTrans.processSteps.length} bước)
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {currentTrans.processSteps.map((s, idx) => (
                              <div key={idx} className="p-2.5 border border-vanich-line text-xs">
                                <div className="font-semibold text-foreground flex items-center gap-1.5">
                                  {s.hanzi && <span className="font-hanzi text-vanich-red">{s.hanzi}</span>}
                                  <span>{s.title}</span>
                                  {s.timeline && <span className="text-[10px] text-muted-foreground ml-auto">{s.timeline}</span>}
                                </div>
                                <p className="text-muted-foreground mt-1 mb-0">{s.desc}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Gói dịch vụ */}
                      {currentTrans.pricingPackages && currentTrans.pricingPackages.length > 0 && (
                        <div className="border border-vanich-line p-4 bg-white space-y-2.5">
                          <h4 className="text-xs font-semibold text-vanich-red uppercase tracking-wider">
                            Gói dịch vụ ({currentTrans.pricingPackages.length})
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            {currentTrans.pricingPackages.map((p, idx) => (
                              <div
                                key={idx}
                                className={`p-3 border text-xs ${p.isPopular ? "border-vanich-red bg-vanich-paper/50" : "border-vanich-line"}`}
                              >
                                <div className="font-semibold text-foreground flex items-center justify-between">
                                  <span>{p.name}</span>
                                  {p.hanzi && <span className="font-hanzi text-vanich-gold">{p.hanzi}</span>}
                                </div>
                                {p.price && <div className="text-vanich-red font-semibold mt-0.5">{p.price}</div>}
                                <ul className="list-disc pl-4 mt-1.5 space-y-0.5 text-muted-foreground">
                                  {p.features.map((f, fi) => (
                                    <li key={fi}>{f}</li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Hỏi đáp FAQ */}
                      {currentTrans.faqItems && currentTrans.faqItems.length > 0 && (
                        <div className="border border-vanich-line p-4 bg-white space-y-2">
                          <h4 className="text-xs font-semibold text-vanich-red uppercase tracking-wider">
                            Hỏi đáp thường gặp ({currentTrans.faqItems.length})
                          </h4>
                          <div className="space-y-2">
                            {currentTrans.faqItems.map((faq, idx) => (
                              <div key={idx} className="border-t border-vanich-line pt-2 first:border-0 first:pt-0 text-xs">
                                <div className="font-semibold text-foreground">{faq.question}</div>
                                <p className="text-muted-foreground mt-0.5 mb-0">{faq.answer}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Hộp SEO Meta */}
                      {(currentTrans.metaTitle || currentTrans.metaDescription) && (
                        <div className="rounded-none border border-vanich-line p-4 bg-vanich-paper space-y-2">
                          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                            <ExternalLink className="size-3.5" /> Thẻ SEO Meta
                          </h4>
                          {currentTrans.metaTitle && (
                            <div className="text-xs">
                              <span className="text-muted-foreground">SEO Title: </span>
                              <span className="font-medium text-foreground">{currentTrans.metaTitle}</span>
                            </div>
                          )}
                          {currentTrans.metaDescription && (
                            <div className="text-xs">
                              <span className="text-muted-foreground">SEO Description: </span>
                              <span className="text-foreground">{currentTrans.metaDescription}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="py-6 text-center text-xs text-muted-foreground">
                      Chưa có bản dịch cho ngôn ngữ này.
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </>
          )}
        </div>

        {/* Footer */}
        <DialogFooter className="p-4 border-t border-vanich-line bg-muted/10 shrink-0 flex items-center justify-between sm:justify-between">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpenChange(false)}
          >
            Đóng
          </Button>

          {onEdit && service && (
            <Button
              type="button"
              size="sm"
              className="gap-1.5"
              onClick={() => {
                onOpenChange(false);
                onEdit();
              }}
            >
              <Edit2 className="size-3.5" /> Chỉnh sửa dịch vụ
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
