import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing/Landing";
import TaskList from "./pages/TaskList/TaskList";
import TaskDetails from "./pages/TaskDetails/TaskDetails";
import NotFound from "./pages/NotFound/NotFound";

function App() {
  return (
    <>
      <Navbar user={null} />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/tasks" element={<TaskList />} />
        <Route path="/tasks/:taskId" element={<TaskDetails />} />

        {/* any url that is not listed above */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
