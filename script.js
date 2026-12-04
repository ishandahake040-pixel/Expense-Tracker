

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


const form = document.getElementById("expenseForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("title").value;
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;
    const payment = document.getElementById("payment").value;

    const transaction = {
        title: title,
        amount: amount,
        category: category,
        date: date,
        payment: payment
    };


    transactions.push(transaction);

    
    localStorage.setItem("transactions", JSON.stringify(transactions));


    displayTransactions();

    
    form.reset();

});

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

displayTransactions();
