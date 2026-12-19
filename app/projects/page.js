import { PageIntro } from "@/components/ui";
import ProjectIndex from "@/components/ProjectIndex";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <>
      <PageIntro
        title="Our *projects*"
        intro="Ongoing and completed open plot developments, each laid out for families who want land they can afford."
      />
      <ProjectIndex />
    </>
  );
}
