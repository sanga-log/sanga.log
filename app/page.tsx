import type { Metadata } from "next";
import HeroThronglet from "@/components/HeroThronglet";

// 홈은 루트 제목·설명을 그대로 쓰므로 createPageMetadata 대신 canonical만 둔다.
// page의 alternates는 layout 값을 통째로 덮어쓰므로 RSS 링크도 함께 적는다
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/feed.xml" },
  },
};

export default function Home() {
  return <HeroThronglet />;
}
