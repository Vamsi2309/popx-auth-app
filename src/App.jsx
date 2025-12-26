import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./assets/pages/Login";
import Signup from "./assets/pages/Signup";
import Account from "./assets/pages/Account";
import Welcome from "./assets/pages/Welcome";

function App() {
  return (
    <div className="app-wrapper">
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
