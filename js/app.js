const clockElement = document.querySelector("#clock");
const weekdayElement = document.querySelector("#weekday");
const dateElement = document.querySelector("#date");
const greetingElement = document.querySelector("#greeting");

const timeFormatter = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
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

// Mantém a tela ligada enquanto o Smart Display estiver visível.
let screenWakeLock = null;
let wakeLockRequest = null;

async function keepScreenAwake() {
  if (!("wakeLock" in navigator)) {
    console.info("Screen Wake Lock não é compatível com este navegador.");
    return;
  }

  if (document.visibilityState !== "visible" || screenWakeLock || wakeLockRequest) {
    return;
  }

  const request = navigator.wakeLock.request("screen");
  wakeLockRequest = request;

  try {
    const lock = await request;
    screenWakeLock = lock;

    lock.addEventListener("release", () => {
      if (screenWakeLock === lock) {
        screenWakeLock = null;
      }
    });

    console.info("Screen Wake Lock ativado.");
  } catch (error) {
    console.warn("Não foi possível manter a tela ligada:", error);
  } finally {
    if (wakeLockRequest === request) {
      wakeLockRequest = null;
    }
  }
}

// O navegador libera o Wake Lock quando a página fica oculta.
// Ao voltar para o painel, solicitamos outro automaticamente.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    keepScreenAwake();
  }
});

window.addEventListener("pageshow", keepScreenAwake);
window.addEventListener("focus", keepScreenAwake);

updateDashboard();
setInterval(updateDashboard, 1000);
keepScreenAwake();
