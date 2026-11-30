const clockElement = document.querySelector("#clock");
const weekdayElement = document.querySelector("#weekday");
const dateElement = document.querySelector("#date");
const greetingElement = document.querySelector("#greeting");

const timeFormatter = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false
});

const weekdayFormatter = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long"
});

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric"
});

function getGreeting(hour) {
  if (hour >= 5 && hour < 12) return "Bom dia.";
  if (hour >= 12 && hour < 18) return "Boa tarde.";
  return "Boa noite.";
}

function updateDashboard() {
  const now = new Date();
  clockElement.textContent = timeFormatter.format(now);
  weekdayElement.textContent = weekdayFormatter.format(now);
  dateElement.textContent = dateFormatter.format(now);
  greetingElement.textContent = getGreeting(now.getHours());
}

updateDashboard();
setInterval(updateDashboard, 1000);
