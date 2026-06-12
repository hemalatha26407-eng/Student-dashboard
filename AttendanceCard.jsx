function AttendanceCard() {
  const percentage = 75;

  return (
    <div className="card attendance-card">
      <h3>Attendance</h3>

      <div className="circle">
        <span>{percentage}%</span>
      </div>
    </div>
  );
}

export default AttendanceCard;