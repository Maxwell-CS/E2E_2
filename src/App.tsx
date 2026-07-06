import UsersRegister from "./component/RegisterUser";
import UsersLogin from "./component/LoginUser";
import PassengerDashboard from "./component/PassengerDashboard";
import RequestTrip from "./component/RequestTrip";
import DriverDashboard from "./component/DriverDashboard";
import TripDetail from "./component/TripDetail";
import History from "./component/History";
import { BrowserRouter, Route, Routes } from "react-router-dom";


function App() {
  return (
    <div className="bg-white">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UsersLogin />} />
          <Route path="/register" element={<UsersRegister />} />
          <Route path="/passenger" element={<PassengerDashboard />} />
          <Route path="/passenger/request" element={<RequestTrip />} />
          <Route path="/driver" element={<DriverDashboard />} />
          <Route path="/trips/:id" element={<TripDetail />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
