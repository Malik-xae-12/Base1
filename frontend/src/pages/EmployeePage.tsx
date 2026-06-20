import { useEffect, useState } from "react";

import EmployeeForm from "../components/EmployeeForm";

import {
  createEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee,
} from "../services/employeeapi";

import type { Employee } from "../types/Employee";

function EmployeePage() {
  const [employees, setEmployees] = useState<Employee[]>([]);

  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const data = await getEmployees();

    setEmployees(data);
  };

  const handleCreate = async (name: string, email: string) => {
    await createEmployee({
      name,
      email,
    });

    loadEmployees();
  };

  const handleUpdate = async (name: string, email: string) => {
    if (!editingEmployee) return;

    await updateEmployee(editingEmployee.id, {
      name,
      email,
    });

    setEditingEmployee(null);

    loadEmployees();
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm("Delete this employee?");

    if (!confirmed) return;

    await deleteEmployee(id);

    loadEmployees();
  };

  return (
    <div>
      <h1>Employees</h1>

      {!editingEmployee ? (
        <EmployeeForm onSubmit={handleCreate} buttonText="Create Employee" />
      ) : (
        <EmployeeForm
          onSubmit={handleUpdate}
          initialName={editingEmployee.name}
          initialEmail={editingEmployee.email}
          buttonText="Update Employee"
        />
      )}

      <hr />

      {employees.map((employee) => (
        <div key={employee.id}>
          <p>{employee.name}</p>

          <p>{employee.email}</p>

          <button onClick={() => setEditingEmployee(employee)}>Edit</button>

          <button onClick={() => handleDelete(employee.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default EmployeePage;
