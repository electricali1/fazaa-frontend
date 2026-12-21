import { useState } from "react";
import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import { logout } from "./services/authService";
import Landing from "./pages/Landing/Landing";
import SignupPage from "./pages/SignupPage";
import SignInPage from "./pages/SigninPage";
import TaskList from "./pages/TaskList/TaskList";
import TaskDetails from "./pages/TaskDetails/TaskDetails";
import TaskForm from "./pages/TaskForm/TaskForm";
import MyTasks from "./pages/MyTasks/MyTasks";
import MyApplications from "./pages/MyApplications/MyApplications";
import Profile from "./pages/Profile/Profile";
import EditProfile from "./pages/EditProfile/EditProfile";
import Notifications from "./pages/Notifications/Notifications";
import NotFound from "./pages/NotFound/NotFound";

function getUserFromToken() {
  const token = localStorage.getItem("token");

  if (!token) return null;

  return JSON.parse(atob(token.split(".")[1]));
}

function App() {
  const [user, setUser] = useState(getUserFromToken());

  function handleLogout() {
    logout();
    setUser(null);
  }

  return (
    <>
      <Navbar user={user} handleLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage setUser={setUser} />} />
        <Route path="/tasks" element={<TaskList />} />
        <Route path="/tasks/new" element={<TaskForm user={user} />} />
        <Route path="/tasks/:taskId" element={<TaskDetails user={user} />} />
        <Route path="/tasks/:taskId/edit" element={<TaskForm user={user} />} />
        <Route path="/my-tasks" element={<MyTasks user={user} />} />
        <Route path="/my-applications" element={<MyApplications user={user} />} />
        <Route path="/profile/edit" element={<EditProfile user={user} />} />
        <Route path="/profile/:userId" element={<Profile user={user} />} />
        <Route path="/notifications" element={<Notifications user={user} />} />

        {/* any url that is not listed above */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
