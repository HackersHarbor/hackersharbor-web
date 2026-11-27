import type { Metadata } from "next";

import WrecksStudio from "./components/WrecksStudio";

export const metadata: Metadata = {
  title: "The Wrecks | HackersHarbor",
  description:
    "Report bugs, discuss issues, share feedback, and track improvements across HackersHarbor.",
};

export default function WrecksPage() {
  return <WrecksStudio />;
}
