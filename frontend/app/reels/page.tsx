import { getApiReels } from "@/lib/api";
import ReelsClient from "./ReelsClient";

export const metadata = {
  title: "Artistry in Motion | Reels & Stories | Two Fold Beauty Salon Dubai",
  description:
    "Watch behind-the-scenes transformations, hair styling tutorials, and luxury bridal glam in motion across Dubai.",
};

export default async function ReelsPage() {
  const reels = await getApiReels();
  return <ReelsClient initialReels={reels} />;
}
