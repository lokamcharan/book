




// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import AdminDashboard from "./pages/AdminDashboard";
// import LibrarianDashboard from "./pages/LibrarianDashboard";
// import UserDashboard from "./pages/UserDashboard";
// import ProtectedRoute from "./routes/ProtectedRoute";
// import Otp from "./pages/Otp";

// const App: React.FC = () => {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Default → login */}
//         <Route path="/" element={<Navigate to="/login" replace />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />

//         {/* OTP page */}
//         <Route path="/otp" element={<Otp />} />

//         {/* Dashboards protected by role */}
//         <Route
//           path="/admin"
//           element={
//             <ProtectedRoute allowedRoles={["admin"]}>
//               <AdminDashboard />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/librarian"
//           element={
//             <ProtectedRoute allowedRoles={["librarian"]}>
//               <LibrarianDashboard />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/user"
//           element={
//             <ProtectedRoute allowedRoles={["user"]}>
//               <UserDashboard />
//             </ProtectedRoute>
//           }
//         />

//         {/* Unauthorized fallback */}
//         <Route path="/unauthorized" element={<div style={{ padding: 40 }}>Unauthorized</div>} />
//       </Routes>
//     </BrowserRouter>
//   );
// };

// export default App;



import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import LibrarianDashboard from "./pages/LibrarianDashboard";
import UserDashboard from "./pages/UserDashboard";
import BooksPage from "./pages/BooksPage";
import ProtectedRoute from "./routes/ProtectedRoute";
import Otp from "./pages/Otp";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default → login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* OTP page */}
        <Route path="/otp" element={<Otp />} />

        {/* Dashboards protected by role */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/librarian"
          element={
            <ProtectedRoute allowedRoles={["librarian"]}>
              <LibrarianDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        {/* Books page - accessible to all authenticated users */}
        <Route
          path="/books"
          element={
            <ProtectedRoute allowedRoles={["user", "librarian", "admin"]}>
              <BooksPage />
            </ProtectedRoute>
          }
        />

        {/* Unauthorized fallback */}
        <Route
          path="/unauthorized"
          element={<div style={{ padding: 40 }}>Unauthorized</div>}
        />
        
        {/* Catch-all route */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
