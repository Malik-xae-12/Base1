import axios from "axios";
import type { Employee } from "../types/Employee";
import type { CreateEmployee } from "../types/CreateEmployee";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const getEmployees = async (): Promise<Employee[]> => {
  const response = await axios.get<Employee[]>(
    `${API_URL}/employees`
  );

  return response.data;
};



export const createEmployee =
  async (
    employee: CreateEmployee
  ): Promise<Employee> => {
    const response =
      await axios.post<Employee>(
        `${API_URL}/employees`,
        employee
      );

    return response.data;
};


export const updateEmployee =
  async (
    id: number,
    employee: CreateEmployee
  ): Promise<Employee> => {

    const response =
      await axios.put<Employee>(
        `${API_URL}/employees/${id}`,
        employee
      );

    return response.data;
};


export const deleteEmployee =
  async (
    id: number
  ): Promise<void> => {

    await axios.delete(
      `${API_URL}/employees/${id}`
    );
};