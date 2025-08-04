import { Route, Routes } from "react-router-dom";
import EGovernanceHomepage from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Loginpage";
import ApplicationFormMarathi from "./form/ApplicationForm";
import RegistrationForm from "./form/RegistrationForm";
import RegistrationPage from "./form/RegistrationPage";
import 'bootstrap/dist/css/bootstrap.min.css';
import DepartmentViewDashboard from "./pages/DepartmentViewDashboard";
import TrackingPage from "./pages/TrackingPage";


function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<EGovernanceHomepage/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/admindashboard" element={<DepartmentViewDashboard/>} />
      <Route path="/dashboard" element={<Dashboard />} />
      {/* <Route path="/form" element={<ApplicationFormMarathi/>} /> */}
      {/* <Route path="/form" element={<RegistrationForm/>} /> */}
      <Route path="/registration/*" element={<RegistrationPage />} />
      <Route path="/track" element={<TrackingPage />} />
      

    </Routes>
    </>
  );
}

export default App;
