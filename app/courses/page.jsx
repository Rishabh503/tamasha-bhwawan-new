import CoursesBrowser from "../../components/course/CoursesBrowser";
import { JsonLd } from "../../components/general/JsonLd";
import { breadcrumbJsonLd, coursesJsonLd, coursesPageMetadata } from "../../data/metaData";
import { programmes } from "../../data/programmes";
import { listCourses } from "../lib/content";

export const metadata = coursesPageMetadata;
export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const courses = await listCourses();

  return (
    <div className="min-h-screen bg-gray-50">
      <JsonLd data={coursesJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Courses", path: "/courses" }])} />

      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-gray-900">Hindustani Classical Music Courses</h1>
          <p className="text-gray-600 mt-2 max-w-3xl text-lg">
            Tamasha Bhawan teaches Hindustani classical and light classical vocal, online and in
            Delhi. Choose the classical course for Gandharva Mahavidyalaya exams, or light classical
            for thumri, dadra and ghazal.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid gap-6 lg:grid-cols-2">
        {programmes.map((programme) => (
          <section
            key={programme.id}
            id={programme.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 scroll-mt-24"
          >
            <h2 className="text-2xl font-bold text-gray-900">{programme.title}</h2>
            <p className="text-gray-700 font-medium mt-1">{programme.subtitle}</p>
            <p className="text-gray-600 mt-3">{programme.desc}</p>
            <p className="text-gray-900 mt-3">
              <strong>Level:</strong> {programme.level} · <strong>Schedule:</strong>{" "}
              {programme.duration}
            </p>
            <ul className="list-disc pl-5 mt-3 space-y-1 text-gray-700">
              {programme.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a
              href={programme.enrollLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-5 bg-gray-900 text-white px-5 py-2.5 rounded-lg hover:bg-gray-800 transition-colors font-medium"
            >
              Apply for {programme.title}
            </a>
          </section>
        ))}
      </div>

      <CoursesBrowser courses={courses} />
    </div>
  );
}
