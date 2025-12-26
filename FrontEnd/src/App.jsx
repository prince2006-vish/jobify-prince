import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
// Public Pages
import NavBar from './componants/NavBar';
import Footer from './componants/Footer';
import Home from './General/Home';
import Services from './General/Services';
import Enquiry from './General/Enquiry';
import Imagegallery from './General/Imagegallery';
import Login from './General/Login';
import Nweuser from './General/Nweuser';
import Viewjob from './General/Viewjob';
import ForgetPassword from './General/ForgotPassword';
import ResetPassword from './General/ResetPassword';
import ForgotPassword from './General/ForgotPassword'; // Adjust the path as needed

// ... rest of your App component code
// Admin Components
import Sidebar from './componants/Sidebar';
import NavbarAdmin from './componants/NavbarAdmin';
import JobOverview from './componants/JobOverview';
import Dashboard from './Admin/Dashboard';
import JobManagement from './Admin/JobManagement';
import ResultManagement from './Admin/ResultManagement';
import LoginInfo from './Admin/LoginInfo';
import Feedback from './Admin/Feedback';
import Enquiries from './Admin/Enquiries';
import Settings from './Admin/Settings';
import Profile from './Admin/Profile';
const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/"
          element={
            <>
              <NavBar />
              <Home />
              <Footer />
            </>
          }
        />
        <Route
          path="/services"
          element={
            <>
              <NavBar />
              <Services />
              <Footer />
            </>
          }
        />
        <Route
          path="/enquiry"
          element={
            <>
              <NavBar />
              <Enquiry />
              <Footer />
            </>
          }
        />
        <Route
          path="/imagegallery"
          element={
            <>
              <NavBar />
              <Imagegallery />
              <Footer />
            </>
          }
        />
        <Route
          path="/login"
          element={
            <>
              <NavBar />
              <Login />
              <Footer />
            </>
          }
        />
        <Route>
          {/* ... other routes */}
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>

        <Route
          path="/reset-password/:token"
          element={
            <>
              <NavBar />
              <ResetPassword />
              <Footer />
            </>
          }
        />

        <Route
          path="/newuser"
          element={
            <>
              <NavBar />
              <Nweuser />
              <Footer />
            </>
          }
        />
        <Route
          path="/viewjob"
          element={
            <>
              <NavBar />
              <Viewjob />
              <Footer />
            </>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/dashboard"
          element={
            <div className="flex h-screen bg-gray-100 font-sans">
              <Sidebar sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
              <div className="flex-1 flex flex-col overflow-hidden">
                <NavbarAdmin toggleSidebar={toggleSidebar} />
                <main className="flex-1 overflow-y-auto p-4 bg-gray-100">
                  <Dashboard />
                </main>
              </div>
            </div>
          }
        />

        <Route
          path="/job-management"
          element={
            <AdminLayout
              sidebarOpen={sidebarOpen}
              toggleSidebar={toggleSidebar}
              content={<JobManagement />}
            />
          }
        />

        <Route
          path="/result-management"
          element={
            <AdminLayout
              sidebarOpen={sidebarOpen}
              toggleSidebar={toggleSidebar}
              content={<ResultManagement />}
            />
          }
        />

        <Route
          path="/login-info"
          element={
            <AdminLayout
              sidebarOpen={sidebarOpen}
              toggleSidebar={toggleSidebar}
              content={<LoginInfo />}
            />
          }
        />

        <Route
          path="/feedback"
          element={
            <AdminLayout
              sidebarOpen={sidebarOpen}
              toggleSidebar={toggleSidebar}
              content={<Feedback />}
            />
          }
        />

        <Route
          path="/enquiries"
          element={
            <AdminLayout
              sidebarOpen={sidebarOpen}
              toggleSidebar={toggleSidebar}
              content={<Enquiries />}
            />
          }
        />

        <Route
          path="/settings"
          element={
            <AdminLayout
              sidebarOpen={sidebarOpen}
              toggleSidebar={toggleSidebar}
              content={<Settings />}
            />
          }
        />
        <Route
          path="/profile"
          element={
            <AdminLayout
              sidebarOpen={sidebarOpen}
              toggleSidebar={toggleSidebar}
              content={<Profile />}
            />
          }
        />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
};

// Admin layout wrapper component
const AdminLayout = ({ sidebarOpen, toggleSidebar, content }) => (
  <div className="flex h-screen bg-gray-100 font-sans">
    <Sidebar sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
    <div className="flex-1 flex flex-col overflow-hidden">
      <NavbarAdmin toggleSidebar={toggleSidebar} />
      <main className="flex-1 overflow-y-auto p-4 bg-gray-100">{content}</main>
    </div>
  </div>
);

export default App;
