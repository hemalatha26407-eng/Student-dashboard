import { useState } from "react";

function Cgpa() {
  const [marks, setMarks] = useState("");
  const [cgpa, setCgpa] = useState(null);

  const calculateCgpa = () => {
    let mark = parseFloat(marks);

    if (isNaN(mark) || mark > 100) return;

    let result = (mark / 10).toFixed(2);
    setCgpa(result);
  };

  return (
    <div className="card">
      <h3>CGPA Calculator</h3>

      <input
        type="number"
        placeholder="Enter marks (out of 100)"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />

      <button onClick={calculateCgpa}>Calculate</button>

      {cgpa && <p>Your CGPA: {cgpa}</p>}
    </div>
  );
}

export default Cgpa;