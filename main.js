let balance = Number(localStorage.getItem('balance')) || 0;
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

const balance1 = document.getElementById("balance");
const list1 = document.getElementById("list");
const error1 = document.querySelector(".error");
const max1 = document.getElementById("max");
const min1 = document.getElementById("min");
const uncorrect1 = document.querySelector(".uncorrect");

function save() {
    localStorage.setItem('balance', balance);
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

function render() {
    balance1.textContent = balance;
    list1.innerHTML = ''; 
    if (expenses.length === 0) {
        max1.textContent = min1.textContent = 0;
    } else {
    let amounts = expenses.map(e => e.amount);
    let max = Math.max(...amounts);
    let min = Math.min(...amounts);
    max1.textContent = max;
    min1.textContent = min;
    }
    expenses.forEach((expense, index) => {
        const li = document.createElement('li');
        let categoryText
        if (expense.category1 === "Другое") {
            categoryText = expense.otherCategory;
        } else {
            categoryText = expense.category1;
        }
        li.innerHTML = `<b>${expense.rashod1}<br> ${categoryText}<br>
         ${expense.amount} тенге<br> ${expense.data}<b>  
           <button onclick="removeExpense(${index})">Удалить</button><hr>`;
        list1.appendChild(li);
    })
}


function setBalance() {
    const value = Number(document.getElementById("startBalance").value);
    if (value > 0) {
        balance = value;
        save();
        render();
    } else { uncorrect1.textContent = "Введите корректное значение";

    }
    document.getElementById("startBalance").value = '';
};
console.log(localStorage);

const categorySelect = document.getElementById("category");
const otherCategory = document.getElementById("other");
categorySelect.addEventListener("change", function() {
    if (this.value === "Другое") {
        otherCategory.style.display = "block";
    } else { otherCategory.style.display = "none";
    }
}) 


function addRashod() {
    const rashod1 = document.getElementById("rashod").value;
    const category1 = document.getElementById("category").value;
    const amount = Number(document.getElementById("amount").value);
    const amountError1 = document.getElementById("amountError");

    error1.textContent = "";
    amountError1.textContent = "";

    

    if (amount <= 0) {
        amountError1.textContent = "Введите корректную сумму";
        return;
    };
    if (amount > balance) {
        error1.textContent = "Недостаточно средств";
        return;
    }
    const expense = {
        rashod1,
        category1, 
        otherCategory: otherCategory.value,
        amount,
        data: new Date().toLocaleDateString()
    };
    expenses.push(expense);
    balance -= amount;
    save();
    render();

    document.getElementById("rashod").value = '';
    document.getElementById("amount").value = '';
    document.getElementById("amountError").textContent = ''; 
    otherCategory.value = "";
    otherCategory.style.display = "none";
    console.log(expense)
};

function removeExpense(index) {
        balance += expenses[index].amount
        expenses.splice(index, 1);
        save ();
        render ();
};

render();