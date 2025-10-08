import { useState } from "react";
import ExpenseList from "./components/ExpenseList";
import { ExpenseFilter } from "./components/ExpenseFilter";
import ExpenseForm from "./components/ExpenseForm";
import categories from "./components/categories";
function App() {
  const [selectedCategory, setSelectedCategory] = useState("");

  const [expenses, setExpenses] = useState([
    { id: 1, description: "Duopass", amount: 50.0, category: "Health" },
    {
      id: 2,
      description: "Electricity Bill",
      amount: 75.5,
      category: "Utilities",
    },
    {
      id: 3,
      description: "Netflix subscription",
      amount: 10.0,
      category: "Entertainment",
    },
  ]);

  const visibleExpenses = selectedCategory
    ? expenses.filter((e) => e.category === selectedCategory)
    : expenses;

  return (
    <>
      <div className="mb-5 mx-4">
        <ExpenseForm></ExpenseForm>
      </div>
      <div className="mb-3 mx-4">
        <ExpenseFilter
          onSelectCategory={(category) => setSelectedCategory(category)}
        ></ExpenseFilter>
      </div>
      <ExpenseList
        expenses={visibleExpenses}
        onDelete={(id) => setExpenses(expenses.filter((e) => e.id !== id))}
      ></ExpenseList>
    </>
  );
}

export default App;
