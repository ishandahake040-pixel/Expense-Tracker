
// Array to store all transactions
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Get the form
const form = document.getElementById("expenseForm");

// When user submits the form
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Collect all form values
    const title = document.getElementById("title").value;
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;
    const payment = document.getElementById("payment").value;

    // Create a transaction object
    const transaction = {
        title: title,
        amount: amount,
        category: category,
        date: date,
        payment: payment
    };

    // Add transaction to array
    transactions.push(transaction);

    // Save transactions
    localStorage.setItem("transactions", JSON.stringify(transactions));

    // Display transactions
    displayTransactions();

    // Clear form
    form.reset();

});

// Function to display transactions
function displayTransactions() {

    const list = document.getElementById("transactionList");

    list.innerHTML = "";

    transactions.forEach(function(transaction) {

        const row = document.createElement("tr");

        const values = [
            transaction.title,
            "₹" + transaction.amount,
            transaction.category,
            transaction.date,
            transaction.payment
        ];

        values.forEach(function(value) {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        list.appendChild(row);

    });

}

// Display saved transactions when page loads
displayTransactions();
