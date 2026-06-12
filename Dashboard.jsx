import AttendanceCard from "../components/AttendanceCard";
import Notes from "../components/Notes";
import Timetable from "../components/Timetable";
import Cgpa from "../components/Cgpa";
import Goals from "../components/Goals";

function Dashboard() {
  return (
    <div className="dashboard">
      <h2 className="title">Student Dashboard</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        <AttendanceCard />
        {/* <div className="card">Notes</div>
        <div className="card">CGPA</div> */}
        <Notes />
        <Timetable />
        <Cgpa />
        <Goals />
      </div>
    </div>
  );
}

export default Dashboard;