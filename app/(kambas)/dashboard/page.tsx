"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import {
  Button,
  Card,
  CardBody,
  CardImg,
  CardText,
  CardTitle,
  Col,
  FormControl,
  Row,
} from "react-bootstrap";
import * as client from "../courses/client";
import { setCourses } from "../courses/reducer";
import { RootState } from "../store";
import { enroll, unenroll } from "../enrollments/reducer";
import * as enrollmentsClient from "../enrollments/client";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { courses } = useSelector((state: RootState) => state.coursesReducer);
  const { currentUser } = useSelector((state: RootState) => state.accountReducer);

  const currentUserId = (currentUser as { _id?: string; role?: string } | null)?._id;
  const isFaculty = (currentUser as { role?: string } | null)?.role === "FACULTY";

  const [showAllCourses, setShowAllCourses] = useState(false);
  const [myCourseIds, setMyCourseIds] = useState<string[]>([]);
  const [course, setCourse] = useState({
    _id: "0",
    name: "New Course",
    number: "New Number",
    startDate: "2023-09-10",
    endDate: "2023-12-15",
    image: "/images/reactjs.jpg",
    description: "New Description",
  });

  const isEnrolled = (c: { _id: string; author?: string }) =>
    isFaculty || !currentUserId || myCourseIds.includes(c._id) || c.author === currentUserId;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      (async () => {
        const mine = await client.findMyCourses();
        setMyCourseIds(mine.map((c: { _id: string }) => c._id));
        dispatch(setCourses(showAllCourses ? await client.fetchAllCourses() : mine));
      })().catch(console.error);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [showAllCourses, currentUser, dispatch]);

  const onAdd = async () => {
    const created = await client.createCourse(course);
    dispatch(setCourses([...courses, created]));
    if (currentUserId) setMyCourseIds((ids) => (ids.includes(created._id) ? ids : [...ids, created._id]));
  };

  const onUpdate = async () => {
    await client.updateCourse(course);
    dispatch(setCourses(courses.map((c: { _id: string }) => (c._id === course._id ? course : c))));
  };

  const onDelete = async (courseId: string) => {
    await client.deleteCourse(courseId);
    dispatch(setCourses(courses.filter((c: { _id: string }) => c._id !== courseId)));
    setMyCourseIds((ids) => ids.filter((id) => id !== courseId));
  };

  const onEnroll = async (courseId: string) => {
    await enrollmentsClient.enrollCurrentUserInCourse(courseId);
    setMyCourseIds((ids) => (ids.includes(courseId) ? ids : [...ids, courseId]));
    if (currentUserId) dispatch(enroll({ user: currentUserId, course: courseId }));
  };

  const onUnenroll = async (courseId: string) => {
    await enrollmentsClient.unenrollCurrentUserFromCourse(courseId);
    setMyCourseIds((ids) => ids.filter((id) => id !== courseId));
    if (currentUserId) dispatch(unenroll({ user: currentUserId, course: courseId }));
  };

  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title">Dashboard</h1>
      <hr />

      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 className="mb-0">New Course</h5>
        <button
          className="btn btn-primary"
          id="wd-toggle-enrollments"
          onClick={() => setShowAllCourses((v) => !v)}
        >
          Enrollments
        </button>
      </div>

      {isFaculty && (
        <>
          <div className="mb-2">
            <button className="btn btn-primary float-end" id="wd-add-new-course-click" onClick={onAdd}>
              Add
            </button>
            <button className="btn btn-warning float-end me-2" id="wd-update-course-click" onClick={onUpdate}>
              Update
            </button>
          </div>
          <br />
          <FormControl className="mb-2" value={course.name} onChange={(e) => setCourse({ ...course, name: e.target.value })} />
          <FormControl
            as="textarea"
            rows={3}
            value={course.description}
            onChange={(e) => setCourse({ ...course, description: e.target.value })}
          />
        </>
      )}

      <hr />
      <h2 id="wd-dashboard-published">Published Courses ({courses.length})</h2>
      <hr />

      <div id="wd-dashboard-courses" className="ms-4">
        <Row xs={1} sm={2} md={3} lg={4} xl={5} className="g-4">
          {courses.map((c: { _id: string; name: string; description: string; author?: string }) => (
            <Col key={c._id} className="wd-dashboard-course" style={{ width: "300px" }}>
              <Card>
                <Link
                  href={isEnrolled(c) ? `/courses/${c._id}/home` : "/dashboard"}
                  className="wd-dashboard-course-link text-decoration-none text-dark"
                  onClick={(e) => {
                    if (!isEnrolled(c)) e.preventDefault();
                  }}
                >
                  <CardImg variant="top" src="/images/reactjs.jpg" width="100%" height={160} />
                  <CardBody>
                    <CardTitle className="wd-dashboard-course-title text-nowrap overflow-hidden">{c.name}</CardTitle>
                    <CardText className="wd-dashboard-course-description overflow-hidden" style={{ height: "100px" }}>
                      {c.description}
                    </CardText>
                    <Button variant="primary">Go</Button>
                    {currentUserId && isEnrolled(c) && (
                      <button
                        className="btn btn-danger float-end"
                        id={`wd-unenroll-course-${c._id}`}
                        onClick={async (event) => {
                          event.preventDefault();
                          await onUnenroll(c._id);
                        }}
                      >
                        Unenroll
                      </button>
                    )}
                    {currentUserId && !isEnrolled(c) && (
                      <button
                        className="btn btn-success float-end"
                        id={`wd-enroll-course-${c._id}`}
                        onClick={async (event) => {
                          event.preventDefault();
                          await onEnroll(c._id);
                        }}
                      >
                        Enroll
                      </button>
                    )}

                    {isFaculty && (
                      <>
                        <button
                          className="btn btn-danger float-end ms-2"
                          id="wd-delete-course-click"
                          onClick={(e) => {
                            e.preventDefault();
                            onDelete(c._id);
                          }}
                        >
                          Delete
                        </button>
                        <button
                          className="btn btn-warning me-2 float-end"
                          id="wd-edit-course-click"
                          onClick={(e) => {
                            e.preventDefault();
                            setCourse({ ...course, ...c });
                          }}
                        >
                          Edit
                        </button>
                      </>
                    )}
                  </CardBody>
                </Link>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
}
