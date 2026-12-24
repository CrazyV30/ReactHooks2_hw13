import React from 'react';

function StudentItem({ student, onIncreaseGrade }) {
  console.log(`Рендер студента: ${student.name}`);

  return (
    <div style={{ marginBottom: '10px' }}>
      <span>
        {student.name} — Оцінка: {student.grade}
      </span>
      <button 
        onClick={() => onIncreaseGrade(student.id)} 
        style={{ marginLeft: '10px' }}> Підвищити оцінку
      </button>
    </div>
  );
};
export default React.memo(StudentItem);