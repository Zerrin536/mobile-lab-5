import { useState, useMemo, useEffect } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import Controls from "./components/Controls";

const initialData = [
  { id: 1, name: "Zerrin", grade: 100 },
  { id: 2, name: "Deniz", grade: 90 },
  { id: 3, name: "Defne", grade: 95 },
];

export default function App() {
// Local storage'da kayıt varsa onu yükle, yoksa varsayılan listeyi kullan
const [students, setStudents] = useState(() => {
  const saved = localStorage.getItem("students");
  return saved ? JSON.parse(saved) : initialData;
});
  // students her değiştiğinde localStorage'a kaydet
useEffect(() => {
  localStorage.setItem("students", JSON.stringify(students));
}, [students]);

  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("desc");

  const visible = useMemo(() => {
    let list = [...students];
    if (filter !== "all")
      list = list.filter(s => (filter === "pass" ? s.grade >= 60 : s.grade < 60));
    if (query.trim())
      list = list.filter(s => s.name.toLowerCase().includes(query.toLowerCase()));
    list.sort((a, b) => (sort === "desc" ? b.grade - a.grade : a.grade - b.grade));
    return list;
  }, [students, filter, query, sort]);

  function addStudent({ name, grade }) {
    const trimmed = name.trim();
    const num = Number(grade);
    if (!trimmed || isNaN(num) || num < 0 || num > 100) return;
    if (students.some(s => s.name.toLowerCase() === trimmed.toLowerCase())) return;
    setStudents(prev => [...prev, { id: Date.now(), name: trimmed, grade: num }]);
  }

  function deleteStudent(id) {
    setStudents(prev => prev.filter(s => s.id !== id));
  }

  return (
    <div className="container">
      <h2>Student Dashboard</h2>
      <StudentForm onAdd={addStudent} />
      <Controls
        filter={filter}
        onFilterChange={setFilter}
        query={query}
        onQueryChange={setQuery}
        sort={sort}
        onSortToggle={() => setSort(s => (s === "desc" ? "asc" : "desc"))}
      />
      {visible.length === 0 ? (
        <p>No data to show</p>
      ) : (
        <StudentList students={visible} onDelete={deleteStudent} />
        
      )}
      <div className="stats">
  <p><strong>Total Students:</strong> {students.length}</p>
  <p>
    <strong>Average Grade:</strong>{" "}
    {students.length > 0
      ? (students.reduce((a, b) => a + b.grade, 0) / students.length).toFixed(1)
      : 0}
  </p>
  <p>
    <strong>Pass Rate:</strong>{" "}
    {students.length > 0
      ? (
          (students.filter(s => s.grade >= 60).length / students.length) *
          100
        ).toFixed(0)
      : 0}
    %
  </p>
</div>

    </div>
  );
}
