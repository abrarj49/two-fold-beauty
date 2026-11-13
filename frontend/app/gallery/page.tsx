import { getApiGallery } from "@/lib/api";
import GalleryClient from "./GalleryClient";

export const metadata = {
  title: "Artistry Portfolio & Gallery | Two Fold Beauty Salon Dubai",
  description:
    "Explore our signature hair styling, glamorous bridal makeup, Arabic floral henna, and bespoke beauty transformations in Dubai.",
};

export default async function GalleryPage() {
  const items = await getApiGallery();
  return <GalleryClient initialItems={items} />;
}
