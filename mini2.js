    const nameInput = document.getElementById("expenseName");
    const amountInput = document.getElementById("expenseAmount");
    const addBtn = document.getElementById("addExpenseBtn");
    const clearBtn = document.getElementById("clearAllBtn");
    const expenseList = document.getElementById("expenseList");
    const totalAmount = document.getElementById("totalAmount");

    
    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

   
    function updateLocalStorage() {
      localStorage.setItem("expenses", JSON.stringify(expenses));
    }

    // function renderExpenses() {
    //   expenseList.innerHTML = "";
    //   let total = 0;

    //   expenses.forEach((exp, index) => {
    //     total += exp.amount;

    //     const li = document.createElement("li");
    //     li.innerHTML = `
    //       <span>${exp.name} - ₹${exp.amount}</span>
    //       <button class="delete-btn" onclick="deleteExpense(${index})">✕</button>
    //     `;
    //     expenseList.appendChild(li);
    //   });

    //   totalAmount.textContent = total.toFixed(2);
    // }

    function renderExpenses() {
  expenseList.innerHTML = ""; 
  let total = 0;

  expenses.forEach((exp, index) => {
    total += exp.amount;

    const li = document.createElement("li");
    li.textContent = `${exp.name}: ₹${exp.amount}`; 

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.className = "delete-btn";
    delBtn.onclick = () => deleteExpense(index);

    li.appendChild(delBtn);
    expenseList.appendChild(li);
  });

  totalAmount.textContent = total.toFixed(2);
}

    function addExpense() {
      const name = nameInput.value.trim();
      const amount = Number(amountInput.value);

      if (name === "" || amount <= 0) {
        alert("Please enter valid expense details!");
        return;
      }

      expenses.push({ name, amount });
      updateLocalStorage();
      renderExpenses();

      nameInput.value = "";
      amountInput.value = "";
    }

    function deleteExpense(index) {
      expenses.splice(index, 1);
      updateLocalStorage();
      renderExpenses();
    }

    clearBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to clear all expenses?")) {
        expenses = [];
        updateLocalStorage();
        renderExpenses();
      }
    });

   
    addBtn.addEventListener("click", addExpense);
    document.addEventListener("DOMContentLoaded", renderExpenses);
  