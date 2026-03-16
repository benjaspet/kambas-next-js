import { createSlice } from "@reduxjs/toolkit";
import { enrollments } from "../database";
import { v4 as uuidv4 } from "uuid";

type Enrollment = {
  _id: string;
  user: string;
  course: string;
};

const initialState = {
  enrollments: enrollments as Enrollment[],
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
    },
    unenroll: (state, { payload }: { payload: { user: string; course: string } }) => {
      state.enrollments = state.enrollments.filter(
        (e) => !(e.user === payload.user && e.course === payload.course),
      );
    },
  },
});

export const { enroll, unenroll } = enrollmentsSlice.actions;
export default enrollmentsSlice.reducer;
