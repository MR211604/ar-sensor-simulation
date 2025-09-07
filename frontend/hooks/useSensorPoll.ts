import { fetchSensor } from "@/app/api";
import { Sensor } from "@/app/ar/SensorScene";
import { useEffect, useRef, useState } from "react";

export function useSensorPoll() {
  const [sensor, setSensor] = useState<Sensor | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<null | unknown>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchSensor({});
      setSensor(data);
    } catch (error) {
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
