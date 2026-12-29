import SafeImage from "@/components/SafeImage";
import { LineHeading, Rise, WipePhoto } from "@/components/enter";

const photo = {
  team: { src: "/office/office-team.jpg", alt: "Team members working at their desks in the SH Infra office" },
  entrance: { src: "/office/office-entrance.jpg", alt: "Frosted glass entrance doors of the SH Infra office with the company logo" },
};

const Photo = ({ sizes, ...p }) => <SafeImage {...p} fill sizes={sizes} className="object-cover" />;

const SMALL = "(min-width:1280px) 370px, (min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw";

/** Editorial collage. Every frame is 16:9 like the files, so no one and no signboard is cropped. */
export default function OfficeSection({ className = "" }) {
  return (
    <section className={`overflow-x-clip bg-ivory py-14 md:py-24 ${className}`}>
      <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-start">
          <Rise>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
              <span className="h-px w-10 bg-gold" /> Our office
            </p>
          </Rise>
          <LineHeading text="Where families *meet our team*" className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)]" />
          <Rise delay={0.35} className="mt-5 max-w-sm text-stone">
            <p>A welcoming reception and a working office where plots are planned, papers are kept in order and every visitor is attended to.</p>
          </Rise>
        </div>

        <WipePhoto from="left" drift={10} className="sm:col-span-2 lg:col-span-8 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <Photo {...photo.team} sizes="(min-width:1280px) 780px, (min-width:1024px) 62vw, 100vw" />
        </WipePhoto>
        <WipePhoto from="top" drift={22} className="sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-4 lg:col-start-9 lg:row-start-2 lg:w-full lg:self-end">
          <Photo {...photo.entrance} sizes={SMALL} />
        </WipePhoto>
      </div>
    </section>
  );
}
