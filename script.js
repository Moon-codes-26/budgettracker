let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI() {

    const list = document.getElementById("list");
    const balance = document.getElementById("balance");

    list.innerHTML = "";

    let total = 0;

    transactions.forEach((item, index) => {

        total += item.type === "income"
        ? item.amount
        : -item.amount;

        const li = document.createElement("li");

        li.classList.add(item.type);

        li.innerHTML = `
            ${item.text} - ₹${item.amount}
            <button class="delete-btn"
            onclick="deleteTransaction(${index})">
            X
            </button>
        `;

        list.appendChild(li);
    });

    balance.innerText = `₹${total}`;

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function addTransaction() {

    const text =
    document.getElementById("text").value;

    const amount =
    Number(document.getElementById("amount").value);

    const type =
    document.getElementById("type").value;

    if(text === "" || amount <= 0){
        alert("Please fill all fields");
        return;
    }

    transactions.push({
        text,
        amount,
        type
    });

    document.getElementById("text").value = "";
    document.getElementById("amount").value = "";

    updateUI();
}

function deleteTransaction(index){
    transactions.splice(index,1);
    updateUI();
}

updateUI();