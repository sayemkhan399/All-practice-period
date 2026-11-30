let balance = 0;
const balanceEl = document.getElementById('balance');
const amountInput = document.getElementById('amount');
const transactionList = document.getElementById('transaction-list');

function updateBalanceDisplay() {
  balanceEl.textContent = `$${balance.toFixed(2)}`;
}

function addTransaction(type, amount) {
  const li = document.createElement('li');
  li.textContent = `${type}: $${amount.toFixed(2)}`;
  li.classList.add(type.toLowerCase());
  transactionList.prepend(li);
}

function deposit() {
  const amount = parseFloat(amountInput.value);
  if (amount > 0) {
    balance += amount;
    updateBalanceDisplay();
    addTransaction('Deposit', amount);
    amountInput.value = '';
  } else {
    alert('Please enter a valid amount to deposit.');
  }
}

function withdraw() {
  const amount = parseFloat(amountInput.value);
  if (amount > 0 && amount <= balance) {
    balance -= amount;
    updateBalanceDisplay();
    addTransaction('Withdrawal', amount);
    amountInput.value = '';
  } else {
    alert('Invalid withdrawal amount.');
  }
}
