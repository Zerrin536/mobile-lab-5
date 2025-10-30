import StudentItem from "./StudentItem";

export default function StudentList({ students, onDelete }) {
  return (
    <ul>
      {students.map(s => (
        <StudentItem key={s.id} student={s} onDelete={onDelete} />
      ))}
    </ul>
  );
}
