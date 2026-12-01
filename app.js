const KEY = "expenses.v1";
let items = JSON.parse(localStorage.getItem(KEY) || "[]");

const $ = (sel) => document.querySelector(sel);
const money = new Intl.NumberFormat("ru-RU",
  { style: "currency", currency: "RUB", maximumFractionDigits: 0 });

function save() {
  localStorage.setItem(KEY, JSON.stringify(items));
}

function render() {
  const list = $("#list");
  list.textContent = "";

  const total = items.reduce((sum, i) => sum + i.amount, 0);
  $("#total").textContent = money.format(total);
  $("#empty").style.display = items.length ? "none" : "block";

  items.slice().reverse().forEach((item) => {
    const li = document.createElement("li");

    const left = document.createElement("div");
    const cat = document.createElement("div");
    cat.className = "cat";
    cat.textContent = item.category;
    left.appendChild(cat);

    if (item.note) {
      const note = document.createElement("div");
      note.className = "note";
      note.textContent = item.note;
      left.appendChild(note);
    }

    const sum = document.createElement("div");
    sum.className = "sum";
    sum.textContent = money.format(item.amount);

    li.appendChild(left);
    li.appendChild(sum);
    list.appendChild(li);
  });
}

$("#form").addEventListener("submit", (event) => {
  event.preventDefault();

  const amount = Number($("#amount").value.replace(",", "."));
  if (!amount || amount <= 0) {
    $("#amount").focus();
    return;
  }

  items.push({
    amount: amount,
    category: $("#category").value,
    note: $("#note").value.trim(),
    date: new Date().toISOString(),
  });

  save();
  render();
  event.target.reset();
  $("#amount").focus();
});

render();
