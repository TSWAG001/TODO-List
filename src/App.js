import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Todo from "./TodoApp/Todo";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<Todo/>}/>
        </Routes>
      </BrowserRouter>

      
    </>
  );
}

export default App;
