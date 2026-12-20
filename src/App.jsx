import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing/Landing";
import SignupPage from "./pages/SignupPage";
import TaskList from "./pages/TaskList/TaskList";
import TaskDetails from "./pages/TaskDetails/TaskDetails";
import TaskForm from "./pages/TaskForm/TaskForm";
import MyTasks from "./pages/MyTasks/MyTasks";
import MyApplications from "./pages/MyApplications/MyApplications";
import Profile from "./pages/Profile/Profile";
import EditProfile from "./pages/EditProfile/EditProfile";
import Notifications from "./pages/Notifications/Notifications";
import NotFound from "./pages/NotFound/NotFound";

function App() {
  return (
    <>
      <Navbar user={null} />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/tasks" element={<TaskList />} />
        <Route path="/tasks/new" element={<TaskForm />} />
        <Route path="/tasks/:taskId" element={<TaskDetails />} />
        <Route path="/tasks/:taskId/edit" element={<TaskForm />} />
        <Route path="/my-tasks" element={<MyTasks />} />
        <Route path="/my-applications" element={<MyApplications />} />
        <Route path="/profile/edit" element={<EditProfile />} />
        <Route path="/profile/:userId" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />

        {/* any url that is not listed above */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
