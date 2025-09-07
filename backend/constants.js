const SENSOR_ID = "sensor_12345";

// Estado inicial del sensor
export let sensor = {
  id: SENSOR_ID,
  temperature: 20,
  humidity: 30,
  status: "OK",
  location: "Laboratorio A",
  updatedAt: new Date().toISOString(),
};
