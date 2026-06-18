import './Sidebar.css'
import { Link } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { FaCalendarCheck } from "react-icons/fa";
import { IoMdSpeedometer } from "react-icons/io";
import { FaHospital } from "react-icons/fa";
import { FaUserMd } from "react-icons/fa";
import { IoNotifications } from "react-icons/io5";
import { FaHeartbeat } from "react-icons/fa"; 

function Sidebar() {
  return (
    <div className="sidebar">

      
      <div className="brand">
        <FaHeartbeat className="brand-icon" />
        <h2>Care Bridge</h2>
      </div>

      <nav>
        <Link to="/"><MdDashboard className="icon" /> Dashboard</Link>
        <Link to="/book"><FaCalendarCheck className="icon" /> Appointments</Link>
        <Link to="/queue"><IoMdSpeedometer className="icon" /> Queue Monitor</Link>
        <Link to="/hospitals"><FaHospital className="icon" /> Hospitals</Link>
        <Link to="/doctors"><FaUserMd className="icon" /> Doctors</Link>
        <Link to="/notifications"><IoNotifications className="yicon" /> Notifications</Link>
      </nav>
</div>
  );
}

export default Sidebar;