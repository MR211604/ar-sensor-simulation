import { sensor } from "./constants.js";

export function randomUpdate() {
  sensor.temperature = +(sensor.temperature + (Math.random() - 1) * 2).toFixed(
    1
  );
  sensor.humidity = +(sensor.humidity + Math.random() * 3.5).toFixed(1);

  if (sensor.temperature > 30 || sensor.humidity > 80) sensor.status = "WARM";
  if (sensor.temperature > 35 || sensor.humidity > 90) sensor.status = "ALERT";
  else sensor.status = "OK";

  sensor.updatedAt = new Date().toLocaleString();
}
