let balance = Number(localStorage.getItem("balance")) || 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let categories = JSON.parse(localStorage.getItem("categories")) || [];

const balance1 = document.getElementById("balance");
const list1 = document.getElementById("list");
const errorMessage = document.getElementById("errorMessage");
const max1 = document.getElementById("max");
const min1 = document.getElementById("min");
const uncorrect1 = document.querySelector(".uncorrect");
const categorySelect = document.getElementById("category");

function save() {
    localStorage.setItem("balance", balance);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    localStorage.setItem("categories", JSON.stringify(categories));
}

function renderCategories() {
    categorySelect.innerHTML = "";
    categories.forEach(cat => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        categorySelect.appendChild(option);
    });
}

function render() {
    balance1.textContent = balance;
    list1.innerHTML = "";

    if (expenses.length === 0) {
        max1.textContent = 0;
        min1.textContent = 0;
    } else {
        const amounts = expenses.map(e => e.amount);
        max1.textContent = Math.max(...amounts);
        min1.textContent = Math.min(...amounts);
    }

    expenses.forEach((expense, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <b>${expense.rashod1}</b><br>
            Категория: ${expense.category1}<br>
            ${expense.amount} тенге<br>
            ${expense.data}<br>
            <button onclick="removeExpense(${index})">Удалить</button>
            <hr>
        `;
        list1.appendChild(li);
    });
}

function setBalance() {
    const value = Number(document.getElementById("startBalance").value);

    if (value > 0) {
        balance = value;
        uncorrect1.textContent = "";
        save();
        render();
    } else {
        uncorrect1.textContent = "Введите корректную сумму";
    }

    document.getElementById("startBalance").value = "";
}

function addCategory() {
    const newCategory = document.getElementById("newCategory").value.trim();

    if (newCategory === "") return;

    if (categories.includes(newCategory)) {
        alert("Такая категория уже существует");
        return;
    }

    categories.push(newCategory);
    save();
    renderCategories();

    document.getElementById("newCategory").value = "";
}

function addRashod() {
    const rashod1 = document.getElementById("rashod").value.trim();
    const category1 = categorySelect.value;
    const amount = Number(document.getElementById("amount").value);

    const errorMessage = document.getElementById("errorMessage");
    errorMessage.textContent = "";
    document.getElementById("errorMessage")


    if (rashod1 === "") {
        errorMessage.textContent = "Введите описание расхода";
        return;
    }

    if (isNaN(amount) || amount <= 0) {
        errorMessage.textContent = "Введите корректную сумму";
        return;
    }

    if (amount > balance) {
        errorMessage.textContent = "Недостаточно средств";
        return;
    }

    const expense = {
        rashod1,
        category1,
        amount,
        data: new Date().toLocaleDateString()
    };

    expenses.push(expense);
    balance -= amount;

    save();
    render();

    document.getElementById("rashod").value = "";
    document.getElementById("amount").value = "";
}


function removeExpense(index) {
    balance += expenses[index].amount;
    expenses.splice(index, 1);
    save();
    render();
}

renderCategories();
render();
