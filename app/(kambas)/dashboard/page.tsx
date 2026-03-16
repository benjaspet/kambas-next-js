"use client";
import { useState } from "react";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { addNewCourse, deleteCourse, updateCourse } from "../courses/reducer";
import { enroll, unenroll } from "../enrollments/reducer";
import { RootState } from "../store";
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

export default function Dashboard() {
  const { courses } = useSelector((state: RootState) => state.coursesReducer);
  const { enrollments } = useSelector(
    (state: RootState) => state.enrollmentsReducer,
  );
  const { currentUser } = useSelector(
    (state: RootState) => state.accountReducer,
  );
  const currentUserId = (currentUser as { _id?: string } | null)?._id;
  const currentUserRole = (currentUser as { role?: string } | null)?.role;
  const isFaculty = currentUserRole === "FACULTY";
  const [showAllCourses, setShowAllCourses] = useState(false);

  const isEnrolled = (courseId: string) =>
    !!currentUserId &&
    enrollments.some(
      (enrollment) =>
        enrollment.user === currentUserId && enrollment.course === courseId,
    );

  const visibleCourses = courses.filter(
    (course) =>
      showAllCourses || !currentUserId || isEnrolled(course._id),
  );

  const dispatch = useDispatch();
  const [course, setCourse] = useState<{
    _id: string;
    name: string;
    number: string;
    startDate: string;
    endDate: string;
    image?: string;
    description: string;
    [key: string]: unknown;
  }>({
    _id: "0",
    name: "New Course",
    number: "New Number",
    startDate: "2023-09-10",
    endDate: "2023-12-15",
    image: "/images/reactjs.jpg",
    description: "New Description",
  });
  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title">Dashboard</h1> <hr />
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
            <button
              className="btn btn-primary float-end"
              id="wd-add-new-course-click"
              onClick={() => dispatch(addNewCourse(course))}
            >
              Add
            </button>
            <button
              className="btn btn-warning float-end me-2"
              onClick={() => dispatch(updateCourse(course))}
              id="wd-update-course-click"
            >
              Update
            </button>
          </div>
          <br />
          <FormControl
            value={course.name}
            className="mb-2"
            onChange={(e) => setCourse({ ...course, name: e.target.value })}
          />
          <FormControl
            as="textarea"
            value={course.description}
            rows={3}
            onChange={(e) => setCourse({ ...course, description: e.target.value })}
          />
        </>
      )}

      <hr />
      <h2 id="wd-dashboard-published">
        Published Courses ({visibleCourses.length})
      </h2>{" "}
      <hr />
      <div id="wd-dashboard-courses" className="ms-4">
        <Row xs={1} sm={2} md={3} lg={4} xl={5} className="g-4">
          {visibleCourses.map((course) => (
            <Col
              key={course._id}
              className="wd-dashboard-course"
              style={{ width: "300px" }}
            >
              <Card>
                <Link
                  href={isEnrolled(course._id) ? `/courses/${course._id}/home` : "/dashboard"}
                  className="wd-dashboard-course-link text-decoration-none text-dark"
                  onClick={(event) => {
                    if (!isEnrolled(course._id)) {
                      event.preventDefault();
                    }
                  }}
                >
                  <CardImg
                    variant="top"
                    src="/images/reactjs.jpg"
                    width="100%"
                    height={160}
                  />
                  <CardBody>
                    <CardTitle className="wd-dashboard-course-title text-nowrap overflow-hidden">
                      {course.name}
                    </CardTitle>
                    <CardText
                      className="wd-dashboard-course-description overflow-hidden"
                      style={{ height: "100px" }}
                    >
                      {course.description}
                    </CardText>
                    <Button variant="primary">Go</Button>
                    {currentUserId && isEnrolled(course._id) && (
                      <button
                        className="btn btn-danger float-end"
                        id={`wd-unenroll-course-${course._id}`}
                        onClick={(event) => {
                          event.preventDefault();
                          dispatch(unenroll({ user: currentUserId, course: course._id }));
                        }}
                      >
                        Unenroll
                      </button>
                    )}
                    {currentUserId && !isEnrolled(course._id) && (
                      <button
                        className="btn btn-success float-end"
                        id={`wd-enroll-course-${course._id}`}
                        onClick={(event) => {
                          event.preventDefault();
                          dispatch(enroll({ user: currentUserId, course: course._id }));
                        }}
                      >
                        Enroll
                      </button>
                    )}
                    {isFaculty && (
                      <>
                        <button
                          onClick={(event) => {
                            event.preventDefault();
                            dispatch(deleteCourse(course._id));
                          }}
                          className="btn btn-danger float-end ms-2"
                          id="wd-delete-course-click"
                        >
                          Delete
                        </button>
                        <button
                          id="wd-edit-course-click"
                          onClick={(event) => {
                            event.preventDefault();
                            setCourse(course);
                          }}
                          className="btn btn-warning me-2 float-end"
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
