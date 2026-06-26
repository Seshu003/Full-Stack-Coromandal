let expenses = [];
let filteredExpenses = [];

const tablebody = document.getElementById('expenseTableBody');
const totalexs = document.getElementById('totalExpense');
const totaltrans = document.getElementById('totalTransactions');
const highexp = document.getElementById('highestExpense');
const categoryfilter = document.getElementById('filterCategory');
const expform = document.getElementById('expenseForm');
const reportbox = document.getElementById('reportBox');
const emtstate = document.getElementById('emptyState');
const samplebtn = document.getElementById('addSampleBtn');

fetch('expenses.json')
  .then((response) => {
    if (!response.ok) {
      throw new Error('Failed to load expense data');
    }
    return response.json();
  })
  .then((data) => {
    expenses = data;
    applyFilter();
  })
  .catch((error) => {
    reportbox.classList.remove('d-none', 'alert-primary');
    reportbox.classList.add('alert-danger');
    reportbox.textContent = `Error loading data: ${error.message}`;
    console.error(error);
  });

function renderExpenses(data) {
  tablebody.innerHTML = '';

  if (!data.length) {
    emtstate.classList.remove('d-none');
    return;
  }

  emtstate.classList.add('d-none');

  data.forEach((expense) => {
    const row = document.createElement('tr');
    row.innerHTML = 
    `
      <td>#${expense.id}</td>
      <td>
        <div class="fw-semibold">${expense.title}</div>
        <small class="text-secondary">Tracked expense item</small>
      </td>
      <td>${renderCategoryBadge(expense.category)}</td>
      <td><span class="amount-pill">₹${Number(expense.amount).toLocaleString('en-IN')}</span></td>
      <td class="text-center">
        <button class="btn btn-outline-danger btn-sm delete-btn" data-id="${expense.id}">Delete</button>
      </td>
    `;
    const deleteBtn = row.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', deleteExpense.bind(null, expense.id));
    tablebody.appendChild(row);
  });
}

function renderCategoryBadge(category) {
  const classMap = {
    Food: 'badge-food',
    Travel: 'badge-travel',
    Shopping: 'badge-shopping',
    Bills: 'badge-bills'
  };
  const badgeClass = classMap[category] || 'badge-food';
  return `<span class="category-badge ${badgeClass}">${category}</span>`;
}

function updateSummary(data) {
  const totalExpense = data.reduce((sum, item) => sum + Number(item.amount), 0);
  const highestExpense = data.reduce((max, item) => Math.max(max, Number(item.amount)), 0);
  totalexs.textContent = `₹${totalExpense.toLocaleString('en-IN')}`;
  totaltrans.textContent = data.length;
  highexp.textContent = `₹${highestExpense.toLocaleString('en-IN')}`;
}

function applyFilter() {
  const selectedCategory = categoryfilter.value;
  filteredExpenses = selectedCategory === 'All'
    ? [...expenses]
    : expenses.filter((expense) => expense.category === selectedCategory);

  renderExpenses(filteredExpenses);
  updateSummary(filteredExpenses);
}

function addExpenses(...newExpenses) {
  newExpenses.forEach((expense) => {
    expenses = [...expenses, expense];
  });
  applyFilter();
}

expform.addEventListener('submit', function (event) {
  event.preventDefault();

  const title = document.getElementById('title').value.trim();
  const category = document.getElementById('category').value;
  const amount = document.getElementById('amount').value;

  if (!title || !category || !amount) {
    return;
  }

  const newExpense = {
    id: expenses.length ? Math.max(...expenses.map((expense) => expense.id)) + 1 : 1,
    title,
    category,
    amount: Number(amount)
  };

  addExpenses(newExpense);
  expform.reset();
});

categoryfilter.addEventListener('change', applyFilter);

function deleteExpense(id) {
  expenses = expenses.filter((expense) => expense.id !== id);
  applyFilter();
}

// samplebtn.addEventListener('click', () => {
//   const nextId = expenses.length ? Math.max(...expenses.map((expense) => expense.id)) + 1 : 1;
//   addExpenses(
//     { id: nextId, title: 'Cafe Snacks', category: 'Food', amount: 220 },
//     { id: nextId + 1, title: 'Electricity Bill', category: 'Bills', amount: 1450 }
//   );
// });

function generateReport(prefix, data) {
  const total = data.reduce((sum, item) => sum + Number(item.amount), 0);
  return `${prefix}: ${data.length} transactions recorded with a total expense of ₹${total.toLocaleString('en-IN')}.`;
}

const boundExpenseReport = generateReport.bind(null, 'Bound report');


