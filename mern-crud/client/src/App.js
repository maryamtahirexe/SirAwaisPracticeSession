import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Pages/LoginPage/Login";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import Signup from "./Pages/SignupPage/Signup";
import Dashboard from "./Pages/Dashboard/Dashboard";
import DashboardLayout from "./Pages/Layout/DashboardLayout";

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route path="" element={<Dashboard />} />
          </Route>
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
