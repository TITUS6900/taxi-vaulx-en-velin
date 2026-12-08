import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { communes } from "@/lib/data/communes";
import CommuneTemplate from "@/components/templates/CommuneTemplate";

const commune = communes.find((c) => c.slug === "rillieux-la-pape")!;

export const metadata: Metadata = buildMetadata({
  title: commune.metaTitle,
  description: commune.metaDescription,
  path: "/taxi-rillieux-la-pape",
});

export default function Page() {
  return <CommuneTemplate commune={commune} />;
}
