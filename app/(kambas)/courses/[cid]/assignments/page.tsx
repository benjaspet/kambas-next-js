import Link from "next/link";
import AssignmentControls from "./AssignmentControls";
import { BsGripVertical } from "react-icons/bs";
import ModuleControlButtons from "../modules/ModuleControlButtons";
import LessonControlButtons from "../modules/LessonControlButtons";
import { IoNewspaperOutline } from "react-icons/io5";
import { ListGroup, ListGroupItem } from "react-bootstrap";

import "./styles.css";

export default function Assignments() {
  return (
    <div id="wd-assignments">
      <AssignmentControls />
      <br />
      <ListGroup id="wd-assignments" className="list-group rounded-0">
        <ListGroupItem className="wd-module list-group-item p-0 mb-5 fs-5 border-gray">
          <div className="wd-title p-3 ps-2 bg-secondary d-flex justify-content-between align-items-center">
            <div>
              <BsGripVertical className="me-2 fs-3" />
              ASSIGNMENTS 40% of Total
            </div>
            <ModuleControlButtons />
          </div>
          <ListGroup className="wd-assignments list-group rounded-0">
            <ListGroupItem className="wd-lesson list-group-item p-3 ps-1">
              <div className="d-flex align-items-start">
                <div className="me-3">
                  <BsGripVertical className="fs-3" />
                  <IoNewspaperOutline className="fs-3 text-success" />
                </div>
                <div className="flex-grow-1">
                  <Link
                    className="wd-assignment-link text-dark text-decoration-none fw-bold"
                    href="/courses/1234/assignments/123"
                  >
                    Assignment 1
                  </Link>
                  <div className="text-muted small">
                    <span className="text-danger">Multiple Modules</span> | <strong>Not available until</strong> May 6 at 12:00am<br />
                    <strong>Due</strong> May 13 at 11:59pm | 100 pts
                  </div>
                </div>
                <LessonControlButtons />
              </div>
            </ListGroupItem>
            <ListGroupItem className="wd-lesson list-group-item p-3 ps-1">
              <div className="d-flex align-items-start">
                <div className="me-3">
                  <BsGripVertical className="fs-3" />
                  <IoNewspaperOutline className="fs-3 text-success" />
                </div>
                <div className="flex-grow-1">
                  <Link
                    className="wd-assignment-link text-dark text-decoration-none fw-bold"
                    href="/courses/1234/assignments/456"
                  >
                    Assignment 2
                  </Link>
                  <div className="text-muted small">
                    <span className="text-danger">Multiple Modules</span> | <strong>Not available until</strong> May 13 at 12:00am<br />
                    <strong>Due</strong> May 20 at 11:59pm | 100 pts
                  </div>
                </div>
                <LessonControlButtons />
              </div>
            </ListGroupItem>
            <ListGroupItem className="wd-lesson list-group-item p-3 ps-1">
              <div className="d-flex align-items-start">
                <div className="me-3">
                  <BsGripVertical className="fs-3" />
                  <IoNewspaperOutline className="fs-3 text-success" />
                </div>
                <div className="flex-grow-1">
                  <Link
                    className="wd-assignment-link text-dark text-decoration-none fw-bold"
                    href="/courses/1234/assignments/789"
                  >
                    Assignment 3
                  </Link>
                  <div className="text-muted small">
                    <span className="text-danger">Multiple Modules</span> | <strong>Not available until</strong> May 20 at 12:00am<br />
                    <strong>Due</strong> May 27 at 11:59pm | 100 pts
                  </div>
                </div>
                <LessonControlButtons />
              </div>
            </ListGroupItem>
          </ListGroup>
        </ListGroupItem>
      </ListGroup>
    </div>
  );
}
