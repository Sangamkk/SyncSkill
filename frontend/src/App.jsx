import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

// Student Pages
import StudentDashboard from "./pages/StudentDashboard";
import Profile from "./pages/student/Profile";
import Skills from "./pages/student/Skills";
import Projects from "./pages/student/Projects";
import Certificates from "./pages/student/Certificates";
import Resume from "./pages/student/Resume";
import UploadCertificate from "./pages/student/UploadCertificate";

// Organization Pages
import Dashboard from "./pages/organization/Dashboard";
import PendingCertificate from "./pages/organization/PendingCertificates";
import CertificateDetails from "./pages/organization/CertificateDetails";
import VerificationHistory from "./pages/organization/VerificationHistory";
import VerifiedCertificates from "./pages/organization/VerifiedCertificates";

// Company Pages
import CompanyDashboard from "./pages/company/CompanyDashboard";
import VerificationResult from "./pages/company/VerificationResult";
import SearchCertificate from "./pages/company/SearchCertificate";

// Protected Route
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* Authentication */}

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />



        {/* Student Routes */}

        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute role="Student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute role="Student">
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/skills"
          element={
            <ProtectedRoute role="Student">
              <Skills />
            </ProtectedRoute>
          }
        />

        <Route
          path="/projects"
          element={
            <ProtectedRoute role="Student">
              <Projects />
            </ProtectedRoute>
          }
        />

        <Route
          path="/certificates"
          element={
            <ProtectedRoute role="Student">
              <Certificates />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resume"
          element={
            <ProtectedRoute role="Student">
              <Resume />
            </ProtectedRoute>
          }
        />

        <Route
          path="/upload-certificate"
          element={
            <ProtectedRoute role="Student">
              <UploadCertificate />
            </ProtectedRoute>
          }
        />



        {/* Organization Routes */}

        <Route
          path="/organization-dashboard"
          element={
            <ProtectedRoute role="Organization">
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/organization/pending"
          element={
            <ProtectedRoute role="Organization">
              <PendingCertificate />
            </ProtectedRoute>
          }
        />

        <Route
          path="/organization/certificate/:id"
          element={
            <ProtectedRoute role="Organization">
              <CertificateDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/organization/verified"
          element={
            <ProtectedRoute role="Organization">
              <VerifiedCertificates />
            </ProtectedRoute>
          }
        />

        <Route
          path="/organization/history"
          element={
            <ProtectedRoute role="Organization">
              <VerificationHistory />
            </ProtectedRoute>
          }
        />



        {/* Company Routes */}

        <Route
          path="/company-dashboard"
          element={
            <ProtectedRoute role="Company">
              <CompanyDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/verification-result"
          element={
            <ProtectedRoute role="Company">
              <VerificationResult />
            </ProtectedRoute>
          }
        />

        <Route
          path="/search-certificate"
          element={<SearchCertificate />}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;