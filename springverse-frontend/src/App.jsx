import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/app/CourseDetails";
import LearningWorkspace from "./pages/app/LearningWorkspace";
import CreateCourse from "./pages/CreateCourse";
import CodeEditor from "./codeEditor/CodeEditor";
import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/courses"
            element={<Courses />}
          />

          <Route
            path="/course/:id"
            element={<CourseDetails />}
          />

          <Route
            path="/learn/:courseId"
            element={<LearningWorkspace />}
          />

          <Route
            path="/create-course"
            element={<CreateCourse />}
          />

          <Route path="/editor" element={<CodeEditor />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;