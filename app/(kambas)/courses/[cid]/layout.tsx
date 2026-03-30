"use client";

import { ReactNode, useEffect, useState } from "react";
import CourseNavigation from "./navigation";
import Breadcrumb from "./breadcrumb";
import { FaAlignJustify } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useParams, useRouter } from "next/navigation";
import { RootState } from "../../store";

export default function CoursesLayout({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const { cid } = useParams();
  const { courses } = useSelector((state: RootState) => state.coursesReducer);
  const { enrollments } = useSelector(
    (state: RootState) => state.enrollmentsReducer,
  );
  const { currentUser } = useSelector(
    (state: RootState) => state.accountReducer,
  );
  const currentUserId = (currentUser as { _id?: string } | null)?._id;
  const currentUserRole = (currentUser as { role?: string } | null)?.role;
  const course = courses.find((course: { _id: string }) => course._id === cid);
  const enrolledByRecord = !currentUserId || enrollments.some(
    (enrollment) =>
      enrollment.user === currentUserId && enrollment.course === (cid as string),
  );
  const authoredByCurrentUser =
    !!currentUserId &&
    !!course &&
    (course as { author?: string }).author === currentUserId;
  const enrolled = enrolledByRecord || authoredByCurrentUser || currentUserRole === "FACULTY";
  const [navVisible, setNavVisible] = useState(true);

  useEffect(() => {
    if (!enrolled) {
      router.replace("/dashboard");
    }
  }, [enrolled, router]);

  if (!enrolled) return null;
  return (
    <div id="wd-courses">
      <h2 className="d-flex align-items-center">
        <FaAlignJustify
          className="me-4 fs-4 mb-1 text-danger"
          style={{ cursor: "pointer" }}
          onClick={() => setNavVisible((v) => !v)}
        />
        <span className="text-danger">{course?.name || cid}</span>
        <span className="ms-2 text-secondary fs-5">
          <Breadcrumb />
        </span>
      </h2>
      <hr />
      <div className="d-flex">
        {navVisible && (
          <div>
            <CourseNavigation />
          </div>
        )}
        <div className="flex-fill">{children}</div>
      </div>
    </div>
  );
}
