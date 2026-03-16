"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../store";
import { addAssignment, updateAssignment } from "../reducer";
import { Button, FormControl } from "react-bootstrap";

type Assignment = {
  _id: string;
  title: string;
  course: string;
  availableDate: string;
  availableUntil?: string;
  dueDate: string;
  points: number;
  description: string;
};

type AssignmentDraft = {
  title: string;
  description: string;
  points: number;
  dueDate: string;
  availableDate: string;
  availableUntil: string;
};

const toDateInputValue = (value?: string) => {
  if (!value) return "";
  return value.split("T")[0];
};

export default function AssignmentEditor() {
  const { cid, aid } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const { assignments } = useSelector(
    (state: RootState) => state.assignmentsReducer,
  );
  const { currentUser } = useSelector(
    (state: RootState) => state.accountReducer,
  );
  const currentUserRole = (currentUser as { role?: string } | null)?.role;

  const isFaculty = currentUserRole === "FACULTY";
  const courseId = cid as string;
  const assignmentId = aid as string;
  const editingAssignment = assignments.find(
    (a: Assignment) => a._id === assignmentId,
  );
  const isNew = assignmentId === "new";

  useEffect(() => {
    if (!isFaculty) {
      router.replace(`/courses/${courseId}/assignments`);
    }
  }, [isFaculty, courseId, router]);

  const [draft, setDraft] = useState<AssignmentDraft>({
    title: editingAssignment?.title || "",
    description: editingAssignment?.description || "",
    points: editingAssignment?.points || 100,
    dueDate: toDateInputValue(editingAssignment?.dueDate),
    availableDate: toDateInputValue(editingAssignment?.availableDate),
    availableUntil:
      toDateInputValue(editingAssignment?.availableUntil) ||
      toDateInputValue(editingAssignment?.dueDate),
  });

  const saveAssignment = () => {
    if (!draft.title.trim()) return;

    if (isNew) {
      dispatch(
        addAssignment({
          title: draft.title,
          description: draft.description,
          points: Number(draft.points),
          dueDate: draft.dueDate,
          availableDate: draft.availableDate,
          availableUntil: draft.availableUntil,
          course: courseId,
        }),
      );
    } else if (editingAssignment) {
      dispatch(
        updateAssignment({
          ...editingAssignment,
          title: draft.title,
          description: draft.description,
          points: Number(draft.points),
          dueDate: draft.dueDate,
          availableDate: draft.availableDate,
          availableUntil: draft.availableUntil,
        }),
      );
    }

    router.push(`/courses/${courseId}/assignments`);
  };

  const cancel = () => {
    router.push(`/courses/${courseId}/assignments`);
  };

  if (!isFaculty) return null;

  return (
    <div id="wd-assignments-editor" className="container-fluid">
      <div className="mb-4">
        <label htmlFor="wd-name" className="form-label fs-5">
          Assignment Name
        </label>
        <FormControl
          id="wd-name"
          className="form-control form-control-lg"
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
        />
      </div>

      <div className="mb-4">
        <label htmlFor="wd-description" className="form-label fs-5">
          Description
        </label>
        <FormControl
          as="textarea"
          id="wd-description"
          rows={6}
          value={draft.description}
          onChange={(e) => setDraft({ ...draft, description: e.target.value })}
        />
      </div>

      <div className="mb-3 row">
        <label htmlFor="wd-points" className="col-sm-3 col-form-label text-end fw-bold fs-6">
          Points
        </label>
        <div className="col-sm-9">
          <FormControl
            id="wd-points"
            type="number"
            className="form-control form-control-lg"
            value={draft.points}
            onChange={(e) =>
              setDraft({ ...draft, points: Number(e.target.value || 0) })
            }
          />
        </div>
      </div>

      <div className="mb-3 row">
        <label htmlFor="wd-due-date" className="col-sm-3 col-form-label text-end fw-bold fs-6">
          Due Date
        </label>
        <div className="col-sm-9">
          <FormControl
            id="wd-due-date"
            type="date"
            className="form-control form-control-lg"
            value={draft.dueDate}
            onChange={(e) => setDraft({ ...draft, dueDate: e.target.value })}
          />
        </div>
      </div>

      <div className="mb-3 row">
        <label htmlFor="wd-available-from" className="col-sm-3 col-form-label text-end fw-bold fs-6">
          Available From
        </label>
        <div className="col-sm-9">
          <FormControl
            id="wd-available-from"
            type="date"
            className="form-control form-control-lg"
            value={draft.availableDate}
            onChange={(e) => setDraft({ ...draft, availableDate: e.target.value })}
          />
        </div>
      </div>

      <div className="mb-3 row">
        <label htmlFor="wd-available-until" className="col-sm-3 col-form-label text-end fw-bold fs-6">
          Available Until
        </label>
        <div className="col-sm-9">
          <FormControl
            id="wd-available-until"
            type="date"
            className="form-control form-control-lg"
            value={draft.availableUntil}
            onChange={(e) => setDraft({ ...draft, availableUntil: e.target.value })}
          />
        </div>
      </div>

      <hr />

      <div className="d-flex justify-content-end gap-2">
        <Button variant="secondary" onClick={cancel}>
          Cancel
        </Button>
        <Button variant="danger" onClick={saveAssignment}>
          Save
        </Button>
      </div>
    </div>
  );
}
