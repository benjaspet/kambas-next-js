"use client";

import { ReactNode, useEffect, useState } from "react";
import CourseNavigation from "./navigation";
import Breadcrumb from "./breadcrumb";
import { FaAlignJustify } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useParams, useRouter } from "next/navigation";
import { RootState } from "../../store";
import * as client from "../client";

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
  const [courseName, setCourseName] = useState<string>("");
  const enrolledByRecord = !currentUserId || enrollments.some(
    (enrollment) =>
      enrollment.user === currentUserId && enrollment.course === (cid as string),
  );
  const authoredByCurrentUser =
    !!currentUserId &&
    !!course &&
    (course as { author?: string }).author === currentUserId;
  const hasManagementAccess =
    currentUserRole === "FACULTY" || currentUserRole === "ADMIN";
  const hasEnrollmentData = enrollments.length > 0;
  const shouldRedirect =
    !!currentUserId &&
    hasEnrollmentData &&
    !enrolledByRecord &&
    !authoredByCurrentUser &&
    !hasManagementAccess;
  const [navVisible, setNavVisible] = useState(true);

  useEffect(() => {
    if (shouldRedirect) {
      router.replace("/dashboard");
    }
  }, [shouldRedirect, router]);

  useEffect(() => {
    const loadCourseName = async () => {
      try {
        const fetchedCourses = await client.fetchAllCourses();
        const matchedCourse = fetchedCourses.find(
          (fetchedCourse: { _id: string; name?: string }) => fetchedCourse._id === cid,
        );
        setCourseName(matchedCourse?.name ?? "");
      } catch {
        setCourseName("");
      }
    };

    if (cid) {
      void loadCourseName();
    }
  }, [cid]);

  if (shouldRedirect) return null;
  return (
    <div id="wd-courses">
      <h2 className="d-flex align-items-center">
        <FaAlignJustify
          className="me-4 fs-4 mb-1 text-danger"
          style={{ cursor: "pointer" }}
          onClick={() => setNavVisible((v) => !v)}
        />
        <span className="text-danger">{courseName || course?.name || cid}</span>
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
