import { useEffect, useRef, useState } from "react";
import { Sensor } from "../components/ar/SensorScene";
import { fetchSensor } from "../api";

export function useSensorPoll() {
  const [sensor, setSensor] = useState<Sensor>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<null | unknown>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const load = async () => {
    console.log("useSensorPoll: Starting load...");
    setLoading(true);
    setError(null);

    try {
      const data = await fetchSensor({});
      console.log("useSensorPoll: Fetched data:", data);
      setSensor(data);
    } catch (error) {
      console.log("useSensorPoll: Error:", error);
      setError(error || String(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    timerRef.current = setInterval(load, 5000);
    return () => clearInterval(timerRef.current as NodeJS.Timeout);
  }, []);

  return { sensor, loading, error, reload: load, setSensor };
}
