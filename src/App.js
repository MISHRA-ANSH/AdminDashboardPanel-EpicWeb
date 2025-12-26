import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import UserDetail from "./pages/UserDetail";
import ForgotPassword from "./pages/ForgotPassword";
import Roles from "./pages/Roles";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* DEFAULT ROUTE */}
        <Route path="/" element={<Login />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users"
                element={
                      <ProtectedRoute>
                           <Users />
                             </ProtectedRoute>
       }
           />
           <Route
             path="/settings"
            element={
               <ProtectedRoute>
                   <Settings />
                   </ProtectedRoute>
                   }
                 />

                 <Route
                   path="/users/:id"
                          element={
                           <ProtectedRoute>
                               <UserDetail />
                                  </ProtectedRoute>
                               }
                        />
                        <Route
                           path="/roles"
                             element={
                              <ProtectedRoute>
                                   <Roles />
                                     </ProtectedRoute>
                                       }
                                   />


                                   <Route 
                                    path="/forgot-password" 
                                      element={
                                          <ForgotPassword />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
