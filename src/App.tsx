import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import './App.css'
import SignIn from "./pages/signin";
import SignUp from "./pages/signup";
import Home from "./pages/home";
import { AuthProvider } from "./contexts/authContext";
import Profile from "./pages/profile";


function App() {

  return (
    <>
     <Router>
      <div className="min-h-screen bg-gray-100">
        <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/signin" />} />
          <Route path="/signin" element={<SignIn />} /> 
          <Route path="/signup" element={<SignUp />} />
          <Route path="/home" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        </AuthProvider>
      </div>
    </Router>
    </>
  )
}

export default App
