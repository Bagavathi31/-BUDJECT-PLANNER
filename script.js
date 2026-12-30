// Get saved transactions

let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];

let monthlyBudget =
    Number(localStorage.getItem("monthlyBudget")) || 0;


// Add Transaction

document.getElementById("budgetForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let description =
        document.getElementById("description").value;

    let amount =
        Number(document.getElementById("amount").value);

    let type =
        document.getElementById("type").value;

    let category =
        document.getElementById("category").value;

    let date =
        document.getElementById("date").value;

    if (!description.trim() || !Number.isFinite(amount) ||
        amount <= 0 || !date) {

        alert("Please enter valid transaction details!");
        return;
    }

    let transaction = {

        id: Date.now(),

        description: description,

        amount: amount,

        type: type,

        category: category,

        date: date

    };

    transactions.push(transaction);

    saveData();

    displayTransactions();

    updateDashboard();

    this.reset();

});


// Save Data

function saveData() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


// Update Dashboard

function updateDashboard() {

    let totalIncome = 0;

    let totalExpense = 0;

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {

            totalIncome += transaction.amount;

        } else {

            totalExpense += transaction.amount;

        }

    });

    let balance = totalIncome - totalExpense;

    document.getElementById("income").innerText =
        "₹" + totalIncome.toFixed(2);

    document.getElementById("expense").innerText =
        "₹" + totalExpense.toFixed(2);

    document.getElementById("balance").innerText =
        "₹" + balance.toFixed(2);

    updateBudget(totalExpense);

}


// Set Monthly Budget

function setBudget() {

    monthlyBudget = Number(
        document.getElementById("monthlyBudget").value
    );

    if (!Number.isFinite(monthlyBudget) ||
        monthlyBudget < 0) {

        alert("Enter a valid budget amount!");
        return;

    }

    localStorage.setItem(
        "monthlyBudget",
        monthlyBudget
    );

    updateDashboard();

}


// Update Budget Progress

function updateBudget(totalExpense) {

    let percentage = monthlyBudget > 0
        ? (totalExpense / monthlyBudget) * 100
        : 0;

    let progress = Math.min(percentage, 100);

    document.getElementById("progressBar")
        .style.width = progress + "%";

    let status = document.getElementById("budgetStatus");

    if (monthlyBudget === 0) {

        status.innerText = "Please set your monthly budget.";

    } else if (totalExpense > monthlyBudget) {

        status.innerText = "⚠ Budget exceeded!";

    } else {

        status.innerText =
            "Budget remaining: ₹" +
            (monthlyBudget - totalExpense).toFixed(2);

    }

}


// Display Transactions

function displayTransactions() {

    let list =
        document.getElementById("transactionList");

    list.innerHTML = "";

    transactions.forEach(function(transaction) {

        let row = document.createElement("tr");

        let values = [
            transaction.description,
            "₹" + transaction.amount.toFixed(2),
            transaction.type,
            transaction.category,
            transaction.date
        ];

        values.forEach(function(value) {

            let cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        let actionCell = document.createElement("td");

        let deleteButton = document.createElement("button");

        deleteButton.innerText = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {

            deleteTransaction(transaction.id);

        };

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        list.appendChild(row);

    });

}


// Delete Transaction

function deleteTransaction(id) {

    transactions = transactions.filter(function(transaction) {

        return transaction.id !== id;

    });

    saveData();

    displayTransactions();

    updateDashboard();

}


// Search Transaction

document.getElementById("search")
.addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let rows =
        document.querySelectorAll("#transactionList tr");

    rows.forEach(function(row) {

        let text = row.innerText.toLowerCase();

        row.style.display =
            text.includes(searchValue) ? "" : "none";

    });

});


// Load Existing Data

document.getElementById("monthlyBudget").value =
    monthlyBudget || "";

displayTransactions();

updateDashboard();