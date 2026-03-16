"use client";

import { Provider } from "react-redux";
import HelloRedux from "./hello";
import store from "../store";
import CounterRedux from "./counterRedux";
import AddRedux from "./addRedux";
import TodoList from "./todos/TodoList";

export default function ReduxExamples() {
 return (
   <Provider store={store}>
     <div id="wd-redux-examples">
       <h2>Redux Examples</h2>
       <HelloRedux />
       <CounterRedux />
       <AddRedux />
       <TodoList />
     </div>
   </Provider>
 );
}
