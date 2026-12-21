import React from "react";
import type { Metadata } from "next";
import Script from "next/script";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SideRail } from "@/components/layout/SideRail";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { SideRailProvider } from "@/components/layout/SideRailContext";
import { PublicContentWrapper } from "@/components/layout/PublicContentWrapper";
import { PublicSiteSettingsProvider } from "@/features/site-settings/components/PublicSiteSettingsProvider";
import { getPublicSiteSettingsServer } from "@/features/site-settings/services/site-settings.server";
import { getPublicSeoServer } from "@/features/seo/services/seo.server";

interface Props {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const seo = await getPublicSeoServer();
  const isZh = lang === "zh-CN" || lang === "zh";
  const g = seo.configs.global;
  const siteUrl = /^https?:\/\//i.test(g.siteUrl)
    ? g.siteUrl
    : `https://${g.siteUrl || "vanichlawhanoi.vn"}`;

  const otherVerification: Record<string, string> = {};
  if (g.verification?.bing) otherVerification["msvalidate.01"] = g.verification.bing;
  if (g.verification?.baidu) otherVerification["baidu-site-verification"] = g.verification.baidu;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: isZh ? g.defaultTitle.zh : g.defaultTitle.vi,
      template: isZh ? g.titleTemplate.zh : g.titleTemplate.vi,
    },
    description: isZh ? g.defaultDescription.zh : g.defaultDescription.vi,
    verification: {
      ...(g.verification?.google ? { google: g.verification.google } : {}),
      ...(Object.keys(otherVerification).length > 0 ? { other: otherVerification } : {}),
    },
  };
}

export default async function PublicWebLayout({ children }: Props) {
  const [initialSettings, seoState] = await Promise.all([
    getPublicSiteSettingsServer(),
    getPublicSeoServer(),
  ]);

  const schemaCfg = seoState.configs.schema;
  const globalCfg = seoState.configs.global;
  const baseUrl = (globalCfg.siteUrl || "https://vanichlawhanoi.vn").replace(/\/$/, "");

  const jsonLd = schemaCfg.enabled
    ? {
        "@context": "https://schema.org",
        "@type": schemaCfg.type || "LegalService",
        name: globalCfg.siteName.vi,
        legalName: schemaCfg.legalName,
        alternateName: schemaCfg.alternateName,
        url: baseUrl,
        logo: `${baseUrl}/icon.png`,
        image: /^https?:\/\//i.test(globalCfg.defaultOgImage)
          ? globalCfg.defaultOgImage
          : `${baseUrl}${globalCfg.defaultOgImage.startsWith("/") ? "" : "/"}${globalCfg.defaultOgImage}`,
        telephone: schemaCfg.telephone,
        email: schemaCfg.email,
        taxID: schemaCfg.taxID,
        priceRange: schemaCfg.priceRange,
        openingHours: schemaCfg.openingHours,
        foundingDate: schemaCfg.foundingDate,
        areaServed: schemaCfg.areaServed,
        knowsLanguage: schemaCfg.knowsLanguage,
        ...(schemaCfg.sameAs?.length ? { sameAs: schemaCfg.sameAs } : {}),
        address: {
          "@type": "PostalAddress",
          streetAddress: schemaCfg.streetAddress,
          addressLocality: schemaCfg.addressLocality,
          addressRegion: schemaCfg.addressRegion,
          addressCountry: schemaCfg.addressCountry,
        },
      }
    : null;

  const ga4Id = globalCfg.analytics?.ga4Id?.trim();
  const gtmId = globalCfg.analytics?.gtmId?.trim();

  return (
    <PublicSiteSettingsProvider initialSettings={initialSettings}>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      {ga4Id && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${ga4Id}');`}
          </Script>
        </>
      )}

      {gtmId && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      )}

      <SideRailProvider>
        <div className="flex flex-col min-h-screen bg-white">
          <SideRail />
          <PublicContentWrapper>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </PublicContentWrapper>
          <FloatingContact />
        </div>
      </SideRailProvider>
    </PublicSiteSettingsProvider>
  );
}
