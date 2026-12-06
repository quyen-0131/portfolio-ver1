import type { Metadata } from "next";
import { ClassWork } from "@/components/work/ClassWork";

export const metadata: Metadata = {
  title: "Analytics",
  description:
    "Survey analysis at Decision Lab and statistical modelling at Singapore Management University: R, Excel, SQL, regression, and predictive modelling.",
};

export default function AnalyticsPage() {
  return <ClassWork />;
}
