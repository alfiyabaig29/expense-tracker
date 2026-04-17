import axios from "axios";

const API_URL = "http://localhost:8000/api/expenses";

// ✅ ADD EXPENSE
export const addExpense = async (expenseData) => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.post(API_URL, expenseData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Add Expense Error:", error.response?.data || error.message);
    throw error;
  }
};

// ✅ GET EXPENSES
export const getExpenses = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(API_URL, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Get Expenses Error:", error.response?.data || error.message);
    throw error;
  }
};

// ✅ DELETE EXPENSE
export const deleteExpense = async (id) => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.delete(`${API_URL}/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Delete Error:", error.response?.data || error.message);
    throw error;
  }
};