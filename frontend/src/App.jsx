import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";
import CreateProject from "./pages/createProject";
import ExploreProjects from "./pages/exploreProjects";
import ProjectDetails from "./pages/projectDetails";
import ManageRequests from "./pages/manageRequests";
import MyProjects from "./pages/myProjects";
import Profile from "./pages/profile";
import StudentDirectory from "./pages/studentDirectory";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-project"
          element={
            <ProtectedRoute>
              <CreateProject />
            </ProtectedRoute>
          }
        />

        <Route
          path="/explore-projects"
          element={
            <ProtectedRoute>
              <ExploreProjects />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-projects"
          element={
            <ProtectedRoute>
              <MyProjects />
            </ProtectedRoute>
          }
        />

        <Route
          path="/project/:id"
          element={
            <ProtectedRoute>
              <ProjectDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manage-requests/:id"
          element={
            <ProtectedRoute>
              <ManageRequests />
            </ProtectedRoute>
          }
        />
      <Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
<Route
  path="/students"
  element={
    <ProtectedRoute>
      <StudentDirectory />
    </ProtectedRoute>
  }
/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;