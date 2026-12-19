import { PageHero } from "@/components/ui";
import GalleryGrid from "@/components/GalleryGrid";
import { photo, IMG } from "@/lib/data";

export const metadata = { title: "Gallery" };

export default function Gallery() {
  return (
    <>
      <PageHero
        title="Gallery"
        intro="Site photos, work in progress and the land our layouts grow from."
        img={photo(IMG.survey, 2200)}
        alt="Team surveying a site"
      />
      <GalleryGrid />
    </>
  );
}
