import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import './App.css'

// import Home from './pages/Home'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'

function App() {

  return (
    <>
     <Router>
      <div className="min-h-screen bg-gray-100">
        <Routes>
         
          <Route path="/signin" element={<SignIn />} /> 
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </div>
    </Router>
    </>
  )
}

export default App
