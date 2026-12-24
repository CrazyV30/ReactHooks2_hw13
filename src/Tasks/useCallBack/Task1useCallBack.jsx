import React, { useCallback, useState } from "react";
import StudentItem from "./StudentItem";

const initStudents = [
  { id: 1, name: "Іван", grade: 85 },
  { id: 2, name: "Марія", grade: 92 },
  { id: 3, name: "Петро", grade: 74 }
];

const AddStudentButton = React.memo(({ onAdd }) => {
  console.log('Рендер кнопки "Додати студента"');
  return <button onClick={onAdd}>Додати студента</button>;
});

export default function Task1useCallBack(){
    const [students, setStudents] = useState(initStudents);

    const Grade = useCallback((id) => {
        setStudents((prevStudents) =>
            prevStudents.map((student) =>
                student.id === id ? { ...student, grade: student.grade + 1 } : student
            )
        );
    }, []); 

    const addStudent = useCallback(() => {
        setStudents((prevStudents) => {
            const newId = prevStudents.length + 1;
            return [
                ...prevStudents,
                { id: newId, name: `Студент ${newId}`, grade: 60 }
            ];
        });
    }, []);

    return (
        <>
            <h1>Task 1 useCallBack</h1>
            <h2>Список студентів</h2>      
            {students.map((student) => (
                <StudentItem key={student.id} student={student} onIncreaseGrade={Grade} />
            ))} <br />
            <AddStudentButton onAdd={addStudent} />
        </>
    );
}