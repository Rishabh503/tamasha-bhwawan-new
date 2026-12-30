import CoursesBrowser from "../../components/course/CoursesBrowser";
import CTA from "../../components/general/CTA";
import { JsonLd } from "../../components/general/JsonLd";
import Pathways from "../../components/homepage/components/Pathways";
import { breadcrumbJsonLd, coursesJsonLd, coursesPageMetadata } from "../../data/metaData";
import { listCourses } from "../lib/content";

export const metadata = coursesPageMetadata;
export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const courses = await listCourses();

  return (
    <>
      <JsonLd data={coursesJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Courses", path: "/courses" }])} />

      <header className="wrap grid gap-8 pb-12 pt-10 lg:grid-cols-12 lg:items-end lg:pb-16 lg:pt-16">
        <div className="lg:col-span-7">
          <p lang="hi" className="font-display t-head hindi">तालीम</p>
          <h1 className="font-display t-hero">Classical vocal courses</h1>
        </div>
        <p className="t-lead lg:col-span-5">
          Choose the classical course if you want khayal and the Gandharva Mahavidyalaya exams, or
          light classical for thumri, dadra and ghazal. Both run online and in Delhi.
        </p>
      </header>

      <Pathways headingLevel="h2" />
      <CoursesBrowser courses={courses} />
      <CTA />
    </>
  );
}
