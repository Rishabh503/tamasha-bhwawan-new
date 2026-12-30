import prisma from "../../../lib/prisma";
import { getCurrentUser } from "../../../lib/auth";
import { successResponse, errorResponse } from "../../../lib/apiResponse";

// Anyone may read what the payment page needs. Chapters, videos, notes and
// practice questions are only sent to enrolled students and admins.
const lessons = {
  chapters: {
    orderBy: { order: "asc" },
    include: {
      videos: {
        orderBy: { order: "asc" },
        include: {
          notes: { orderBy: { createdAt: "desc" } },
          pyqs: true,
        },
      },
    },
  },
};

async function canViewLessons(courseId) {
  const user = await getCurrentUser();
  if (!user) return false;
  if (user.role === "ADMIN") return true;
  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: user.id, courseId } },
  });
  return enrollment?.status === "ACTIVE";
}

export async function GET(request, { params }) {
  try {
    const { courseId } = await params;
    const showLessons = await canViewLessons(courseId);

    const course = await prisma.course.findUnique({
      where: { id: courseId, isPublished: true },
      include: {
        ...(showLessons && lessons),
        qrCode: true, // Shown on the payment page
        _count: { select: { chapters: true, enrollments: true } },
      },
    });

    if (!course) {
      return errorResponse("Course not found", 404);
    }

    return successResponse(course);
  } catch (error) {
    console.error("Error fetching course:", error);
    return errorResponse("Failed to fetch course", 500);
  }
}
