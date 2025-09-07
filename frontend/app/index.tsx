import OverlayControls from "@/components/OverlayControls";
import { useSensorPoll } from "@/hooks/useSensorPoll";
import { ViroARSceneNavigator } from "@viro-community/react-viro";
import { useRef } from "react";
import { SafeAreaView } from "react-native";
import { SensorData, updateSensor } from "./api";
import SensorScene, { Sensor } from "./ar/SensorScene";

export default function Index() {
  const { sensor, reload, setSensor } = useSensorPoll();

  const pendingRef = useRef(false);

  async function applyChange(patch: Partial<Sensor & SensorData>) {
    if (pendingRef.current) return;
    pendingRef.current = true;
    const prev = sensor;
    const optimistic = {
      ...sensor,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    setSensor(optimistic);

    try {
      const data = await updateSensor(patch);
      setSensor(data);
    } catch (e) {
      setSensor(prev);
      console.error("Update failed", e);
    } finally {
      setTimeout(() => {
        pendingRef.current = false;
      }, 800);
    }
  }

  const incTemp = () =>
    applyChange({ temperature: (sensor?.temperature ?? 24) + 0.5 });

  const decTemp = () =>
    applyChange({ temperature: (sensor?.temperature ?? 24) - 0.5 });

  const incHum = () => applyChange({ humidity: (sensor?.humidity ?? 50) + 1 });

  const decHum = () => applyChange({ humidity: (sensor?.humidity ?? 50) - 1 });

  const setStatus = (s: string) => applyChange({ status: s });

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ViroARSceneNavigator
        initialScene={{ scene: () => <SensorScene sensor={sensor} /> }}
        style={{ flex: 1 }}
      />
      <OverlayControls
        sensor={sensor}
        onIncTemp={incTemp}
        onDecTemp={decTemp}
        onIncHum={incHum}
        onDecHum={decHum}
        onSetStatus={setStatus}
        onForce={reload}
      />
    </SafeAreaView>
  );
}
