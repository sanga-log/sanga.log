import type { ReactNode } from "react";
import "./print.css";

// robots(noindex)는 상위 app/resume/layout.tsx 설정을 그대로 물려받는다
export default function FrontendResumeLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
