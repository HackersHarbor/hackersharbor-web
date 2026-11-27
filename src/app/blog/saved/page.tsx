
import type { Metadata } from "next";

import BlogHeader from "@/components/blog/BlogHeader";
import BlogFooter from "@/components/blog/BlogFooter";
import SavedArticlesClient from "@/components/blog/SavedArticlesClient";

export const metadata: Metadata = {
  title: "Saved Articles | HackersHarbor",
  description:
    "Your personal collection of saved HackersHarbor articles, tutorials and insights.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function SavedArticlesPage() {
  return (
    <>
      <BlogHeader />

      <SavedArticlesClient />

      <BlogFooter />
    </>
  );
}
