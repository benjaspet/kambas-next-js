"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import AssignmentControls from "./AssignmentControls";
import { BsGripVertical } from "react-icons/bs";
import LessonControlButtons from "../modules/LessonControlButtons";
import { IoNewspaperOutline } from "react-icons/io5";
import { FaTrash } from "react-icons/fa";
import { ListGroup, ListGroupItem } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../store";
import { deleteAssignment, setAssignments } from "./reducer";
import * as client from "./client";
import "./styles.css";

type Assignment = {
  _id: string;
  title: string;
  course: string;
  availableDate: string;
  dueDate: string;
  points: number;
  description: string;
};

const formatAssignmentDate = (dateString: string) => {
  const [year, month, day] = dateString.split("-").map(Number);
  const localDate = new Date(year, month - 1, day);
  return localDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

export default function Assignments() {
  const { cid } = useParams();
  const dispatch = useDispatch();
  const { assignments } = useSelector(
    (state: RootState) => state.assignmentsReducer,
  );
  const { currentUser } = useSelector(
    (state: RootState) => state.accountReducer,
  );
  const currentUserRole = (currentUser as { role?: string } | null)?.role;

  const courseId = cid as string;
  const isFaculty = currentUserRole === "FACULTY";

  useEffect(() => {
    const timer = window.setTimeout(() => {
      (async () => {
        const assignments = await client.findAssignmentsForCourse(courseId);
        dispatch(setAssignments(assignments));
      })().catch(console.error);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [courseId, dispatch]);

  const courseAssignments = assignments.filter(
    (a: Assignment) => a.course === courseId,
  );

  return (
    <div id="wd-assignments">
      <AssignmentControls cid={courseId} isFaculty={isFaculty} />
      <br />
      <ListGroup id="wd-assignments-list" className="list-group rounded-0">
        <ListGroupItem className="wd-module list-group-item p-0 mb-5 fs-5 border-gray">
          <div className="wd-title p-3 ps-2 bg-secondary d-flex justify-content-between align-items-center">
            <div>
              <BsGripVertical className="me-2 fs-3" />
              ASSIGNMENTS 40% of Total
            </div>
            <LessonControlButtons />
          </div>
          <ListGroup className="wd-assignments list-group rounded-0">
            {courseAssignments.map((assignment: Assignment) => (
              <ListGroupItem
                key={assignment._id}
                className="wd-lesson list-group-item p-3 ps-1"
              >
                <div className="d-flex align-items-start">
                  <div className="me-3">
                    <BsGripVertical className="fs-3" />
                    <IoNewspaperOutline className="fs-3 text-success" />
                  </div>
                  <div className="flex-grow-1">
                    {isFaculty ? (
                      <Link
                        className="wd-assignment-link text-dark text-decoration-none fw-bold"
                        href={`/courses/${courseId}/assignments/${assignment._id}`}
                      >
                        {assignment.title}
                      </Link>
                    ) : (
                      <span className="fw-bold">{assignment.title}</span>
                    )}
                    <div className="text-muted small">
                      <span className="text-danger">Multiple Modules</span> |{" "}
                      <strong>Not available until</strong>{" "}
                      {formatAssignmentDate(assignment.availableDate)}{" "}
                      at 12:00am
                      <br />
                      <strong>Due</strong>{" "}
                      {formatAssignmentDate(assignment.dueDate)}{" "}
                      at 11:59pm | {assignment.points} pts
                    </div>
                  </div>
                  {isFaculty ? (
                    <div className="float-end">
                      <FaTrash
                        className="text-danger me-2 mt-1"
                        onClick={async () => {
                          if (window.confirm("Remove this assignment?")) {
                            await client.deleteAssignment(assignment._id);
                            dispatch(deleteAssignment(assignment._id));
                          }
                        }}
                      />
                      <LessonControlButtons />
                    </div>
                  ) : (
                    <LessonControlButtons />
                  )}
                </div>
              </ListGroupItem>
            ))}
          </ListGroup>
        </ListGroupItem>
      </ListGroup>
    </div>
  );
}
