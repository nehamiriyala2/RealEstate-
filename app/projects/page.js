import { PageHero } from "@/components/ui";
import ProjectsGrid from "@/components/ProjectsGrid";
import { photo, IMG } from "@/lib/data";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <>
      <PageHero
        title="Our projects"
        intro="Ongoing and completed open plot developments, each laid out for families who want land they can afford."
        img={photo(IMG.farm, 2200)}
        alt="Farm and fields in evening light"
      />
      <ProjectsGrid />
    </>
  );
}
