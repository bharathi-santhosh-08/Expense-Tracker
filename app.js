/* ================================
   EXPENSE TRACKER - MAIN SCRIPT
================================ */

/* ===== DOM ELEMENTS ===== */
const form = document.getElementById("transactionForm");
const list = document.getElementById("transactionList");

const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");
const balanceDisplay = document.getElementById("balance");

/* ===== LOAD DATA FROM LOCALSTORAGE =====
   If no data exists, initialize empty array
*/
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


/* ================================
   SAVE DATA TO LOCALSTORAGE
================================ */
function saveToLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}


/* ================================
   RENDER TRANSACTION TABLE
   Displays all transactions on UI
================================ */
function renderTransactions() {

  // Clear existing rows
  list.innerHTML = "";

  // Loop through transactions array
  transactions.forEach(transaction => {

    // Create table row
    const row = document.createElement("tr");

    // Add row content dynamically
    row.innerHTML = `
      <td>${transaction.title}</td>
      <td>₹${transaction.amount}</td>
      <td class="${transaction.type === "income" ? "badge-income" : "badge-expense"}">
        ${transaction.type}
      </td>
      <td>${transaction.date}</td>
      <td>
        <button class="edit" onclick="editTransaction(${transaction.id})">Edit</button>
        <button class="delete" onclick="deleteTransaction(${transaction.id})">Delete</button>
      </td>
    `;

    // Append row to table
    list.appendChild(row);
  });

  // Update summary values after rendering
  updateSummary();
}


/* ================================
   UPDATE SUMMARY SECTION
   Calculates totals and balance
================================ */
function updateSummary() {

  let totalIncome = 0;
  let totalExpense = 0;

  // Loop through transactions
  transactions.forEach(transaction => {
    if (transaction.type === "income") {
      totalIncome += transaction.amount;
    } else {
      totalExpense += transaction.amount;
    }
  });

  // Update DOM values
  incomeDisplay.innerText = `₹${totalIncome}`;
  expenseDisplay.innerText = `₹${totalExpense}`;
  balanceDisplay.innerText = `₹${totalIncome - totalExpense}`;
}


/* ================================
   ADD OR UPDATE TRANSACTION
================================ */
form.addEventListener("submit", function(e) {

  // Prevent page reload
  e.preventDefault();

  // Get form values
  const id = document.getElementById("transactionId").value;
  const title = document.getElementById("title").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const type = document.getElementById("type").value;
  const date = document.getElementById("date").value;

  /* ===== EDIT MODE =====
     If hidden ID exists, update existing transaction
  */
  if (id) {

    transactions = transactions.map(transaction =>
      transaction.id == id
        ? { id: Number(id), title, amount, type, date }
        : transaction
    );

  } else {

    /* ===== ADD NEW TRANSACTION ===== */
    const newTransaction = {
      id: Date.now(), // unique ID using timestamp
      title,
      amount,
      type,
      date
    };

    // Push to array
    transactions.push(newTransaction);
  }

  // Save and refresh UI
  saveToLocalStorage();
  renderTransactions();

  // Reset form
  form.reset();
  document.getElementById("transactionId").value = "";
});


/* ================================
   DELETE TRANSACTION
================================ */
function deleteTransaction(id) {

  // Remove selected transaction
  transactions = transactions.filter(transaction => transaction.id !== id);

  // Save updated data
  saveToLocalStorage();

  // Refresh UI
  renderTransactions();
}


/* ================================
   EDIT TRANSACTION
   Load data into form
================================ */
function editTransaction(id) {

  // Find transaction by ID
  const transaction = transactions.find(t => t.id === id);

  // Fill form fields
  document.getElementById("transactionId").value = transaction.id;
  document.getElementById("title").value = transaction.title;
  document.getElementById("amount").value = transaction.amount;
  document.getElementById("type").value = transaction.type;
  document.getElementById("date").value = transaction.date;
}


/* ================================
   INITIAL RENDER ON PAGE LOAD
================================ */
renderTransactions();
