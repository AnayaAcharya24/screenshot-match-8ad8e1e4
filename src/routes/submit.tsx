import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/submit")({
  head: () => ({
    meta: [
      { title: "Submit — Appathon" },
      { name: "description", content: "Submit for Appathon." },
      { property: "og:title", content: "Submit — Appathon" },
      { property: "og:description", content: "Submit for Appathon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <SiteLayout>
      <PageHero eyebrow="Submit" title="This form is being finished." intro="It is not open yet. Please check back soon." />
    </SiteLayout>
  ),
});
