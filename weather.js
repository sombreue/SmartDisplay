const weatherElements = {
  status: document.querySelector("#weather-status"),
  icon: document.querySelector("#weather-icon"),
  temperature: document.querySelector("#temperature"),
  description: document.querySelector("#weather-description"),
  feelsLike: document.querySelector("#feels-like"),
  humidity: document.querySelector("#humidity"),
  location: document.querySelector("#weather-location"),
  minMax: document.querySelector("#min-max"),
  retry: document.querySelector("#retry-location")
};

const weatherDescriptions = {
  0: ["Céu limpo", "☀"],
  1: ["Predominantemente limpo", "◐"],
  2: ["Parcialmente nublado", "◑"],
  3: ["Nublado", "☁"],
  45: ["Nevoeiro", "≋"],
  48: ["Nevoeiro com gelo", "≋"],
  51: ["Garoa fraca", "⋰"],
  53: ["Garoa moderada", "⋰"],
  55: ["Garoa intensa", "⋰"],
  56: ["Garoa congelante fraca", "⋰"],
  57: ["Garoa congelante intensa", "⋰"],
  61: ["Chuva fraca", "☂"],
  63: ["Chuva moderada", "☂"],
  65: ["Chuva forte", "☂"],
  66: ["Chuva congelante fraca", "☂"],
  67: ["Chuva congelante forte", "☂"],
  71: ["Neve fraca", "❄"],
  73: ["Neve moderada", "❄"],
  75: ["Neve forte", "❄"],
  77: ["Grãos de neve", "❄"],
  80: ["Pancadas fracas", "☂"],
  81: ["Pancadas moderadas", "☂"],
  82: ["Pancadas fortes", "☂"],
  85: ["Pancadas de neve", "❄"],
  86: ["Pancadas fortes de neve", "❄"],
  95: ["Trovoada", "ϟ"],
  96: ["Trovoada e granizo", "ϟ"],
  99: ["Trovoada e granizo forte", "ϟ"]
};

function showWeatherError(message, status = "SEM DADOS") {
  weatherElements.status.textContent = status;
  weatherElements.description.textContent = message;
  weatherElements.location.textContent = "Localização indisponível";
  weatherElements.retry.hidden = false;
}

function getPosition() {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) {
      reject(new Error("Este navegador não oferece localização."));
      return;
    }

    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: false,
      timeout: 15000,
      maximumAge: 10 * 60 * 1000
    });
  });
}

async function loadWeather() {
  weatherElements.retry.hidden = true;
  weatherElements.status.textContent = "LOCALIZANDO";
  weatherElements.description.textContent = "Obtendo sua localização...";
  weatherElements.location.textContent = "Aguardando GPS";

  try {
    const position = await getPosition();
    const { latitude, longitude } = position.coords;

    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code",
      daily: "weather_code,temperature_2m_max,temperature_2m_min",
      forecast_days: "1",
      timezone: "auto"
    });

    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    if (!response.ok) throw new Error("Não foi possível consultar o serviço de clima.");

    const data = await response.json();
    const current = data.current;
    const daily = data.daily;
    const [description, icon] = weatherDescriptions[current.weather_code] || ["Condição desconhecida", "·"];

    weatherElements.status.textContent = "ATUALIZADO";
    weatherElements.icon.textContent = icon;
    weatherElements.temperature.textContent = `${Math.round(current.temperature_2m)}°`;
    weatherElements.description.textContent = description;
    weatherElements.feelsLike.textContent = `Sensação ${Math.round(current.apparent_temperature)}°`;
    weatherElements.humidity.textContent = `Umidade ${current.relative_humidity_2m}%`;
    weatherElements.minMax.textContent = `Mín. ${Math.round(daily.temperature_2m_min[0])}° / Máx. ${Math.round(daily.temperature_2m_max[0])}°`;
    weatherElements.location.textContent = "Sua região";
  } catch (error) {
    console.error("Erro ao carregar clima:", error);

    if (error.code === 1) {
      showWeatherError("Permita o acesso à localização para consultar o clima.", "PERMISSÃO");
    } else if (error.code === 2) {
      showWeatherError("Não foi possível determinar sua localização.", "SEM SINAL");
    } else if (error.code === 3) {
      showWeatherError("A localização demorou demais. Tente novamente.", "TEMPO ESGOTADO");
    } else {
      showWeatherError("Verifique sua conexão e tente novamente.", "ERRO");
    }
  }
}

weatherElements.retry.addEventListener("click", loadWeather);
loadWeather();

// Atualiza a previsão a cada 15 minutos.
setInterval(loadWeather, 15 * 60 * 1000);
