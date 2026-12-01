import React from "react";
import type { Metadata } from "next";
import { PostsHeroSection, PostsDirectorySection } from "@/features/posts";
import { buildPageMetadata } from "@/features/seo/utils/metadata.util";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata({ lang, pageKey: "posts" });
}

export default async function PostsPage({ params }: Props) {
  const { lang } = await params;
  return (
    <>
      <PostsHeroSection lang={lang} />
      <PostsDirectorySection lang={lang} />
    </>
  );
}
