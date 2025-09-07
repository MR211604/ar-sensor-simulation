import axios from "axios";

export interface SensorData {
  sensorId?: string;
  timeout?: number;
}

const BASE_URL = "http://localhost:3000";

export async function fetchSensor({ timeout = 3000 }: SensorData) {
  try {
    const res = await axios.get(`${BASE_URL}/api/sensor`);
    return res.data;
  } catch (error) {
    console.log("error", error);
  }
}

export async function updateSensor({
  payload,
}: SensorData & { payload?: Partial<SensorData> }) {
  try {
    const res = await axios.post(`${BASE_URL}/api/sensor`, payload);
    return res.data;
  } catch (error) {
    console.log("error", error);
  }
}
