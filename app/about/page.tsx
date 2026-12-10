import { pageMetadata } from "../lib/seo";
import AboutClient from "../components/AboutClient";

export const metadata = pageMetadata(
  "/about/",
  "About WeRepairSubZero | Independent Sub-Zero Repair in Houston",
  "Who we are: independent, insured, EPA 608 certified Sub-Zero repair specialists in Houston. $120 diagnostic applied toward the work. 90-day labor warranty, 1 year on parts."
);

export default function AboutPage() {
  return <AboutClient />;
}
