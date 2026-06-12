import { useState, useEffect } from "react";

function Goals() {
  const [goal, setGoal] = useState("");
  const [goalsList, setGoalsList] = useState(
    JSON.parse(localStorage.getItem("goals")) || []
  );

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goalsList));
  }, [goalsList]);

  const addGoal = () => {
    if (goal.trim() === "") return;
    setGoalsList([...goalsList, { text: goal, done: false }]);
    setGoal("");
  };

  const toggleDone = (index) => {
    const updated = goalsList.map((g, i) =>
      i === index ? { ...g, done: !g.done } : g
    );
    setGoalsList(updated);
  };

  const deleteGoal = (index) => {
    setGoalsList(goalsList.filter((_, i) => i !== index));
  };

  return (
    <div className="card">
      <h3>Goals</h3>

      <input value={goal} onChange={(e) => setGoal(e.target.value)} />
      <button onClick={addGoal}>Add</button>

      <ul>
        {goalsList.map((g, i) => (
          <li key={i}>
            <span
              onClick={() => toggleDone(i)}
              style={{
                textDecoration: g.done ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {g.text}
            </span>

            <button onClick={() => deleteGoal(i)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Goals;