import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Rooms from "./components/Pages/Rooms.jsx";
import Reservation from "./components/Pages/Reservation.jsx";
import Contact from "./components/Pages/Contact.jsx";
import Home from "./components/Pages/Home.jsx";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    <Home />
      
    </div>
  );
}

export default App;
