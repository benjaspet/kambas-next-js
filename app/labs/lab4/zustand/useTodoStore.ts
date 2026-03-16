"use client";

import { create } from "zustand";

type Todo = {
  id: string;
  title: string;
};

type TodoState = {
  todos: Todo[];
  todo: Todo;
  setTodoTitle: (title: string) => void;
  addTodo: () => void;
  updateTodo: () => void;
  deleteTodo: (id: string) => void;
  selectTodo: (todo: Todo) => void;
};

export const useTodoStore = create<TodoState>((set) => ({
  todos: [
    { id: "1", title: "Learn React" },
    { id: "2", title: "Learn Node" },
  ],
  todo: { id: "-1", title: "Learn Mongo" },

  setTodoTitle: (title) =>
    set((state) => ({
      todo: { ...state.todo, title },
    })),

  addTodo: () =>
    set((state) => {
      if (!state.todo.title.trim()) return state;
      return {
        todos: [
          ...state.todos,
          { ...state.todo, id: new Date().getTime().toString() },
        ],
        todo: { id: "-1", title: "" },
      };
    }),

  updateTodo: () =>
    set((state) => {
      if (state.todo.id === "-1") return state;
      return {
        todos: state.todos.map((item) =>
          item.id === state.todo.id ? state.todo : item,
        ),
        todo: { id: "-1", title: "" },
      };
    }),

  deleteTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((item) => item.id !== id),
    })),

  selectTodo: (todo) => set({ todo }),
}));
