import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import AdminDashboard from "./pages/admin/Dashboard";
import Employee from "./pages/admin/Employee";
import Lead from "./pages/admin/Lead";
import Logs from "./pages/admin/Logs";
import Settings from "./pages/admin/Settings";
import Tasks from "./pages/admin/Tasks";
import CreateEmployee from "./pages/admin/CreateEmployee";
import EmployeeDashboard from "./pages/employees/EmployeeDashboard";
import EmployeeTasks from "./pages/employees/EmployeeTasks";
import Schedule from "./pages/employees/Schedule";
import Documents from "./pages/employees/Documents";
import HelpSupport from "./pages/employees/HelpSupport";
import EmployeeSettings from "./pages/employees/EmployeeSettings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/admin/dashboard"      element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/employee"       element={<ProtectedRoute role="admin"><Employee /></ProtectedRoute>} />
        <Route path="/admin/leads"          element={<ProtectedRoute role="admin"><Lead /></ProtectedRoute>} />
        <Route path="/admin/logs"           element={<ProtectedRoute role="admin"><Logs /></ProtectedRoute>} />
        <Route path="/admin/settings"       element={<ProtectedRoute role="admin"><Settings /></ProtectedRoute>} />
        <Route path="/admin/tasks"          element={<ProtectedRoute role="admin"><Tasks /></ProtectedRoute>} />
        <Route path="/admin/CreateEmployee" element={<ProtectedRoute role="admin"><CreateEmployee /></ProtectedRoute>} />

        <Route path="/employees/dashboard"     element={<ProtectedRoute role="employee"><EmployeeDashboard /></ProtectedRoute>} />
        <Route path="/employee/tasks"          element={<ProtectedRoute role="employee"><EmployeeTasks /></ProtectedRoute>} />
        <Route path="/employee/schedule"       element={<ProtectedRoute role="employee"><Schedule /></ProtectedRoute>} />
        <Route path="/employee/documents"      element={<ProtectedRoute role="employee"><Documents /></ProtectedRoute>} />
        <Route path="/employee/help"           element={<ProtectedRoute role="employee"><HelpSupport /></ProtectedRoute>} />
        <Route path="/employee/settings"       element={<ProtectedRoute role="employee"><EmployeeSettings /></ProtectedRoute>} />


        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
