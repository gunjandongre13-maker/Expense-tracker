const list = document.getElementById("list");
const balanceEl = document.getElementById("balance");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction() {
  const text = document.getElementById("text").value;
  const amount = +document.getElementById("amount").value;

  if (text === "" || amount === 0) return;

  const transaction = { text, amount };
  transactions.push(transaction);
  updateUI();
  saveData();
}

function updateUI() {
  list.innerHTML = "";
  let balance = 0;

  transactions.forEach(t => {
    balance += t.amount;
    const li = document.createElement("li");
    li.innerHTML = `${t.text} <span>₹${t.amount}</span>`;
    list.appendChild(li);
  });

  balanceEl.innerText = balance;
}

function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

updateUI();
