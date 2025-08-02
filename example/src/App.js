import React from 'react';
import Students from './Students';

function App() {
  const students = [
    { name: "Rahul", branch: "CSE" },
    { name: "Anjali", branch: "ECE" },
    { name: "Vikram", branch: "MECH" },
    { name: "Sneha", branch: "CSE" },
    { name: "Arjun", branch: "IT" },
    { name: "Divya", branch: "EEE" },
    { name: "Ravi", branch: "CIVIL" },
    { name: "Kiran", branch: "CSE" },
    { name: "Pooja", branch: "ECE" },
    { name: "Naveen", branch: "MECH" }
  ];

  // create list of Student components using a loop
  const studentElements = [];
  for (let i = 0; i < students.length; i++) {
    studentElements.push(
      <Student key={i} name={students[i].name} branch={students[i].branch} />
    );
  }

  return (
    <div>
      <h1>Student List</h1>
      {studentElements}
    </div>
  );
}

export default App;