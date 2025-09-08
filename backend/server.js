import express from "express";
import cors from "cors";
import { sensor } from "./constants.js";

const app = express();
app.use(cors());
app.use(express.json());

//Actualizando el sensor cada 5 segundos
function generateRandomValue(min, max) {
  return Math.random() * (max - min) + min;
}

setInterval(() => {
  sensor.temperature = +generateRandomValue(20, 30).toFixed(1);
  sensor.humidity = +generateRandomValue(40, 60).toFixed(1);
  if (sensor.temperature <= 28 && sensor.humidity <= 55) sensor.status = "OK";
  if (sensor.temperature > 28 && sensor.humidity > 55) sensor.status = "WARN";
  if (sensor.temperature > 40 && sensor.humidity > 70) sensor.status = "ERROR";
}, 500);

// Obtener la informacion del sensor
app.get("/api/sensor", (req, res) => {
  //Simulando latencia
  const delay = 100 + Math.floor(Math.random() * 200);
  setTimeout(() => {
    res.json(sensor);
  }, delay);
});

// Actualizar la informacion del sensor dependiendo del payload
// que se envie desde el cliente
app.post("/api/sensor", (req, res) => {
  const payload = req.body || {};

  if ("temperature" in payload) {
    const t = Number(payload.temperature);
    if (Number.isNaN(t))
      return res.status(400).json({ error: "temperature must be a number" });
    sensor.temperature = +t.toFixed(1);
  }
  if ("humidity" in payload) {
    const h = Number(payload.humidity);
    if (Number.isNaN(h))
      return res.status(400).json({ error: "humidity must be a number" });
    sensor.humidity = +h.toFixed(1);
  }
  if ("status" in payload) {
    const s = String(payload.status).toUpperCase();
    if (!["OK", "WARN", "ERROR"].includes(s))
      return res.status(400).json({ error: "invalid status" });
    sensor.status = s;
  }
  if ("location" in payload) {
    sensor.location = String(payload.location);
  }
  sensor.updatedAt = new Date().toISOString();

  // simular pequeño delay
  setTimeout(() => res.json(sensor), 200);
});

app.listen(3000, () => {
  console.log("Server running on http://192.168.0.9:3000");
});
