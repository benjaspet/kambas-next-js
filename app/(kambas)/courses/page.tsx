"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { Card, CardBody, CardImg, CardText, CardTitle, Col, Row } from "react-bootstrap";

export default function Courses() {
  const { courses } = useSelector((state: RootState) => state.coursesReducer);
  const { currentUser } = useSelector(
    (state: RootState) => state.accountReducer,
  );
  const { enrollments } = useSelector(
    (state: RootState) => state.enrollmentsReducer,
  );
  const currentUserId = (currentUser as { _id?: string } | null)?._id;

  const visibleCourses = courses.filter(
    (course) =>
      !currentUserId ||
      enrollments.some(
        (enrollment) =>
          enrollment.user === currentUserId &&
          enrollment.course === course._id,
      ),
  );

  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title">Courses</h1>
      <hr />
      <h2 id="wd-dashboard-published">Published Courses ({visibleCourses.length})</h2>
      <hr />
      <div id="wd-dashboard-courses" className="ms-4">
        <Row xs={1} sm={2} md={3} lg={4} xl={5} className="g-4">
          {visibleCourses.map((course) => (
            <Col key={course._id} className="wd-dashboard-course" style={{ width: "300px" }}>
              <Card>
                <Link
                  href={`/courses/${course._id}/home`}
                  className="wd-dashboard-course-link text-decoration-none text-dark"
                >
                  <CardImg variant="top" src="/images/reactjs.jpg" width="100%" height={160} />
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
