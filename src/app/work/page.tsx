import type { Metadata } from "next";

import { WorkIndex } from "@/components/work/work-index";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Selected projects: IRCTC Feedback Dashboard, MahaAthithi, FasalRaksha, Survey Response Predictor and Email Automation.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return <WorkIndex />;
}
