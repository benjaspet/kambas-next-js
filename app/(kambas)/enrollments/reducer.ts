import { createSlice } from "@reduxjs/toolkit";
import { enrollments } from "../database";
import { v4 as uuidv4 } from "uuid";

type Enrollment = {
  _id: string;
  user: string;
  course: string;
};

const ENROLLMENTS_STORAGE_KEY = "kambas.enrollments";

const readStoredEnrollments = (): Enrollment[] | null => {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(ENROLLMENTS_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Enrollment[];
  } catch {
    return null;
  }
};

const persistEnrollments = (allEnrollments: Enrollment[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(
    ENROLLMENTS_STORAGE_KEY,
    JSON.stringify(allEnrollments),
  );
};

const initialState = {
  enrollments: readStoredEnrollments() ?? (enrollments as Enrollment[]),
};

const enrollmentsSlice = createSlice({
  name: "enrollments",
  initialState,
  reducers: {
    enroll: (state, { payload }: { payload: { user: string; course: string } }) => {
      const alreadyEnrolled = state.enrollments.some(
        (e) => e.user === payload.user && e.course === payload.course,
      );
      if (alreadyEnrolled) return;
      state.enrollments = [
        ...state.enrollments,
        { _id: uuidv4(), user: payload.user, course: payload.course },
      ];
      persistEnrollments(state.enrollments);
    },
    unenroll: (state, { payload }: { payload: { user: string; course: string } }) => {
      state.enrollments = state.enrollments.filter(
        (e) => !(e.user === payload.user && e.course === payload.course),
      );
      persistEnrollments(state.enrollments);
    },
  },
});

export const { enroll, unenroll } = enrollmentsSlice.actions;
export default enrollmentsSlice.reducer;
