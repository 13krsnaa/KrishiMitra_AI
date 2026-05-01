import { USE_MOCK, http, delay } from "@/lib/api/client";

const conditions = [
  { code: "clear", label: "Clear", icon: "sun" },
  { code: "partly", label: "Partly cloudy", icon: "cloud-sun" },
  { code: "rain", label: "Light rain", icon: "cloud-rain" },
  { code: "thunder", label: "Thunderstorm", icon: "cloud-lightning" },
  { code: "haze", label: "Haze", icon: "haze" },
];

function dailyForecast(seed = 0) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const base = new Date();
  return Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const c = conditions[(i + seed) % conditions.length];
    return {
      date: d.toISOString().slice(0, 10),
      day: days[(d.getDay() + 6) % 7],
      tempMin: 14 + ((i + seed) % 5),
      tempMax: 24 + ((i * 2 + seed) % 8),
      condition: c.label,
      icon: c.icon,
      rainMm: c.code === "rain" ? 4 + i : c.code === "thunder" ? 12 : 0,
    };
  });
}

export const agroService = {
  async currentWeather({ lat, lon }) {
    if (USE_MOCK) {
      await delay();
      const seed = Math.floor(((lat || 0) + (lon || 0)) * 10) % 5;
      const c = conditions[seed];
      return {
        success: true,
        data: {
          lat,
          lon,
          temp: 22 + seed,
          feels_like: 21 + seed,
          humidity: 55 + seed * 3,
          wind: 8 + seed,
          condition: c.label,
          icon: c.icon,
          updatedAt: new Date().toISOString(),
        },
      };
    }
    const res = await http.get(`/agro/weather?lat=${lat}&lon=${lon}`);
    return res.data;
  },

  async forecast({ lat, lon }) {
    if (USE_MOCK) {
      await delay();
      const seed = Math.floor(((lat || 0) + (lon || 0)) * 10) % 5;
      return { success: true, data: { points: dailyForecast(seed) } };
    }
    const res = await http.get(`/agro/forecast?lat=${lat}&lon=${lon}`);
    return res.data;
  },

  async irrigationAdvice({ lat, lon, cropType }) {
    if (USE_MOCK) {
      await delay();
      const seed = Math.floor(((lat || 0) + (lon || 0)) * 10) % 5;
      const wantsRain = seed === 2;
      return {
        success: true,
        data: {
          cropType,
          recommendedToday: !wantsRain,
          minutes: wantsRain ? 0 : 35,
          rationale: wantsRain
            ? "Light to moderate rainfall expected within 24h. Skip irrigation today and re-evaluate tomorrow."
            : "Soil moisture below threshold for active growth. Drip irrigate for ~35 minutes in early morning.",
          nextCheck: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        },
      };
    }
    const res = await http.post(`/agro/irrigation-advice`, { lat, lon, cropType });
    return res.data;
  },

  async soil({ polyId, lat, lon }) {
    if (USE_MOCK) {
      await delay();
      const seed = Math.floor(((lat || 0) + (lon || 0)) * 10) % 5;
      return {
        success: true,
        data: {
          polyId: polyId || "MOCK_POLYGON",
          moisture: 0.18 + seed * 0.02,
          temperature: 18 + seed,
          t10: 21 + seed,
          updatedAt: new Date().toISOString(),
        },
      };
    }
    const params = new URLSearchParams();
    if (polyId) params.append("polyId", polyId);
    if (lat) params.append("lat", lat);
    if (lon) params.append("lon", lon);
    const res = await http.get(`/agro/soil?${params.toString()}`);
    return res.data;
  },
};
