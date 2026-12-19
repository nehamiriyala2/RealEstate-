import { PageIntro } from "@/components/ui";
import GalleryGrid from "@/components/GalleryGrid";
import { gallery } from "@/lib/data";

export const metadata = { title: "Gallery" };

export default function Gallery() {
  return (
    <>
      <PageIntro
        title="Seen *on site*"
        intro={`${gallery.length} photographs of our layouts: roads and avenues, work in progress, and the plots themselves.`}
      />
      <GalleryGrid />
    </>
  );
}
