import { useState } from "react";
import { Routes, Route, Navigate } from "react-router";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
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

  const payload = JSON.parse(atob(token.split(".")[1]));
  if (payload.exp && payload.exp * 1000 < Date.now()) {
    localStorage.removeItem("token");
    return null;
  }

  return payload;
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
        <Route
          path="/sign-up"
          element={user ? <Navigate to="/tasks" replace /> : <SignupPage />}
        />
        <Route
          path="/sign-in"
          element={user ? <Navigate to="/tasks" replace /> : <SignInPage setUser={setUser} />}
        />
        <Route path="/tasks" element={<TaskList />} />
        <Route
          path="/tasks/new"
          element={
            <ProtectedRoute user={user}>
              <TaskForm user={user} />
            </ProtectedRoute>
          }
        />
        <Route path="/tasks/:taskId" element={<TaskDetails user={user} />} />
        <Route
          path="/tasks/:taskId/edit"
          element={
            <ProtectedRoute user={user}>
              <TaskForm user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-tasks"
          element={
            <ProtectedRoute user={user}>
              <MyTasks user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-applications"
          element={
            <ProtectedRoute user={user}>
              <MyApplications user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile/edit"
          element={
            <ProtectedRoute user={user}>
              <EditProfile user={user} />
            </ProtectedRoute>
          }
        />
        <Route path="/profile/:userId" element={<Profile user={user} />} />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute user={user}>
              <Notifications user={user} />
            </ProtectedRoute>
          }
        />

        {/* any url that is not listed above */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
