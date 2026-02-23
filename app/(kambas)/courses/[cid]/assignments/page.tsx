"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import AssignmentControls from "./AssignmentControls";
import { BsGripVertical } from "react-icons/bs";
import ModuleControlButtons from "../modules/ModuleControlButtons";
import LessonControlButtons from "../modules/LessonControlButtons";
import { IoNewspaperOutline } from "react-icons/io5";
import { ListGroup, ListGroupItem } from "react-bootstrap";
import * as db from "../../../database";
import "./styles.css";

export default function Assignments() {
  const { cid } = useParams();
  const assignments = db.assignments.filter((a) => a.course === cid);

  return (
    <div id="wd-assignments">
      <AssignmentControls />
      <br />
      <ListGroup id="wd-assignments-list" className="list-group rounded-0">
        <ListGroupItem className="wd-module list-group-item p-0 mb-5 fs-5 border-gray">
          <div className="wd-title p-3 ps-2 bg-secondary d-flex justify-content-between align-items-center">
            <div>
              <BsGripVertical className="me-2 fs-3" />
              ASSIGNMENTS 40% of Total
            </div>
            <ModuleControlButtons />
          </div>
          <ListGroup className="wd-assignments list-group rounded-0">
            {assignments.map((assignment) => (
              <ListGroupItem key={assignment._id} className="wd-lesson list-group-item p-3 ps-1">
                <div className="d-flex align-items-start">
                  <div className="me-3">
                    <BsGripVertical className="fs-3" />
                    <IoNewspaperOutline className="fs-3 text-success" />
                  </div>
                  <div className="flex-grow-1">
                    <Link
                      className="wd-assignment-link text-dark text-decoration-none fw-bold"
                      href={`/courses/${cid}/assignments/${assignment._id}`}
                    >
                      {assignment.title}
                    </Link>
                    <div className="text-muted small">
                      <span className="text-danger">Multiple Modules</span> |{" "}
                      <strong>Not available until</strong>{" "}
                      {new Date(assignment.availableDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })} at 12:00am
                      <br />
                      <strong>Due</strong>{" "}
                      {new Date(assignment.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })} at 11:59pm |{" "}
                      {assignment.points} pts
                    </div>
                  </div>
                  <LessonControlButtons />
                </div>
              </ListGroupItem>
            ))}
          </ListGroup>
        </ListGroupItem>
      </ListGroup>
    </div>
  );
}
