"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CoursesBrowser({ courses }) {
  const [enrolledIds, setEnrolledIds] = useState([]);
  const [showMine, setShowMine] = useState(false);

  useEffect(() => {
    fetch("/api/user/enrollments")
      .then((res) => res.json())
      .then(({ success, data }) => success && setEnrolledIds(data.map(({ courseId }) => courseId)))
      .catch((error) => console.error("Error fetching enrollments:", error));
  }, []);

  const visible = showMine ? courses.filter(({ id }) => enrolledIds.includes(id)) : courses;

  return (
    <section className="wrap section">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display t-head">Recorded courses</h2>
        <div role="group" aria-label="Filter courses" className="flex gap-1.5">
          {[[false, `All (${courses.length})`], [true, `Mine (${enrolledIds.length})`]].map(([mine, label]) => (
            <button
              key={label}
              type="button"
              aria-pressed={showMine === mine}
              onClick={() => setShowMine(mine)}
              className={`min-h-12 px-5 font-medium ${showMine === mine ? "bg-ink text-ground" : "bg-panel hover:bg-mineral"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="t-lead mt-10 bg-panel p-8">
          {showMine ? "You have not joined a recorded course yet." : "New recorded courses will appear here."}
        </p>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {visible.map((course) => (
            <CourseItem key={course.id} course={course} enrolled={enrolledIds.includes(course.id)} />
          ))}
        </ul>
      )}
    </section>
  );
}

function CourseItem({ course, enrolled }) {
  const free = Number(course.price) === 0;
  const chapters = course._count?.chapters || 0;

  return (
    <li className="grid bg-panel sm:grid-cols-5">
      <div className="relative min-h-52 overflow-hidden bg-mineral sm:col-span-2">
        {course.imageUrl && (
          <img src={course.imageUrl} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        )}
      </div>
      <div className="flex flex-col items-start gap-3 p-6 sm:col-span-3">
        <h3 className="text-2xl font-semibold leading-tight">{course.title}</h3>
        {course.description && <p className="line-clamp-3 break-words">{course.description}</p>}
        <p className="font-medium">
          {free ? "Free" : `₹${course.price}`}, {chapters} {chapters === 1 ? "chapter" : "chapters"}
        </p>
        <Link href={enrolled ? `/courses/${course.id}` : `/courses/${course.id}/enroll`} rel="nofollow" prefetch={false} className="btn mt-auto">
          {enrolled ? "Continue learning" : "Enrol"}
        </Link>
      </div>
    </li>
  );
}
