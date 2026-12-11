import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./print.css";

// 제출할 곳에 링크로만 건네는 비공개 페이지라 검색 결과에 올리지 않는다
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function ResumeLayout({ children }: { children: ReactNode }) {
  return children;
}
