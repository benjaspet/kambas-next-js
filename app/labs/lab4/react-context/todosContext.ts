"use client";

import React, { createContext, ReactNode, useContext, useState } from "react";

export type Todo = {
  id: string;
  title: string;
};

type TodosContextState = {
  todos: Todo[];
  todo: Todo;
  setTodoTitle: (title: string) => void;
  addTodo: () => void;
  updateTodo: () => void;
  deleteTodo: (id: string) => void;
  selectTodo: (todo: Todo) => void;
};

const TodosContext = createContext<TodosContextState | undefined>(undefined);

export const TodosProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: "1", title: "Learn React" },
    { id: "2", title: "Learn Node" },
  ]);
  const [todo, setTodo] = useState<Todo>({ id: "-1", title: "Learn Mongo" });

  const setTodoTitle = (title: string) => {
    setTodo({ ...todo, title });
  };

  const addTodo = () => {
    if (!todo.title.trim()) return;
    setTodos([...todos, { ...todo, id: new Date().getTime().toString() }]);
    setTodo({ id: "-1", title: "" });
  };

  const updateTodo = () => {
    if (todo.id === "-1") return;
    setTodos(todos.map((item) => (item.id === todo.id ? todo : item)));
    setTodo({ id: "-1", title: "" });
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((item) => item.id !== id));
  };

  const selectTodo = (selectedTodo: Todo) => {
    setTodo(selectedTodo);
  };

  const value: TodosContextState = {
    todos,
    todo,
    setTodoTitle,
    addTodo,
    updateTodo,
    deleteTodo,
    selectTodo,
  };

  return React.createElement(TodosContext.Provider, { value }, children);
};

export const useTodos = () => {
  const context = useContext(TodosContext);
  if (!context) {
    throw new Error("useTodos must be used within TodosProvider");
  }
  return context;
};
