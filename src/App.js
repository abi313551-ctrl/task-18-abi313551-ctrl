import React from "react"

function App() {
  const employees = [
    { id: 1, name: "Arun" },
    { id: 2, name: "Priya" },
    { id: 3, name: "Rahul" }
  ];

  return (
    <div>
      <h1>Employee Directory</h1>

      {employees.map((employee) => (
        <p key={employee.id}>
          {employee.name}
        </p>
      ))}
    </div>
  )
}

export default App