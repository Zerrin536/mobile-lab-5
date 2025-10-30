import { useState } from "react";

export default function StudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onAdd({ name, grade });
    setName("");
    setGrade("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Grade (0-100)"
        value={grade}
        onChange={e => setGrade(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}
