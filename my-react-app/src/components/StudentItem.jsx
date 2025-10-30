export default function StudentItem({ student, onDelete }) {
  const passed = student.grade >= 60;
  return (
    <li className={passed ? "pass" : "fail"}>
      {student.name} — {student.grade} ({passed ? "Pass" : "Fail"})
      <button onClick={() => onDelete(student.id)}>Delete</button>
    </li>
  );
}
