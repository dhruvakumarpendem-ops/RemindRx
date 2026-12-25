const form = document.getElementById("form");
const list = document.getElementById("list");
const summary = document.getElementById("summary");

let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

function save() {
  localStorage.setItem("appointments", JSON.stringify(appointments));
}

function todayDate() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function getStatus(a) {
  if (a.done) return "done";
  if (a.date < todayDate()) return "missed";
  if (a.date === todayDate()) return "today";
  return "upcoming";
}

function addButton(parent, text, action) {
  const button = document.createElement("button");
  button.textContent = text;
  button.onclick = function () {
    action();
    save();
    show();
  };
  parent.appendChild(button);
}

function show() {
  list.innerHTML = "";
  appointments.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  const today = appointments.filter(a => getStatus(a) === "today").length;
  const missed = appointments.filter(a => getStatus(a) === "missed").length;
  summary.textContent = appointments.length
    ? "Today: " + today + " | Missed: " + missed
    : "No appointments yet. Add one using the form.";

  appointments.forEach((a, index) => {
    const li = document.createElement("li");
    li.className = getStatus(a);

    const text = document.createElement("p");
    text.textContent = a.name + " (" + a.phone + "): " + a.type + " on " +
      a.date + " at " + a.time + " [" + getStatus(a) + "]";
    li.appendChild(text);

    if (!a.done) addButton(li, "Mark as visited", () => a.done = true);
    addButton(li, "Delete", () => appointments.splice(index, 1));
    list.appendChild(li);
  });
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  appointments.push({
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    type: document.getElementById("type").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    done: false
  });
  save();
  form.reset();
  show();
});

show();