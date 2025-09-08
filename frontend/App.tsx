import { ViroARSceneNavigator } from "@reactvision/react-viro";
import React, { useRef, useState } from "react";
import { StyleSheet } from "react-native";
import { SensorData, updateSensor } from "./api";
import SensorScene, { Sensor } from "./components/ar/SensorScene";
import OverlayControls from "./components/OverlayControls";
import { useSensorPoll } from "./hooks/useSensorPoll";

export default () => {
  const { sensor, reload, setSensor } = useSensorPoll();
  const [forceUpdateCounter, setForceUpdateCounter] = useState(0);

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

  // Función para forzar actualización del texto en AR
  const forceUpdateAR = () => {
    setForceUpdateCounter((prev) => prev + 1);
  };

  const incTemp = () =>
    applyChange({ temperature: (sensor?.temperature ?? 24) + 0.5 });

  const decTemp = () =>
    applyChange({ temperature: (sensor?.temperature ?? 24) - 0.5 });

  const incHum = () => applyChange({ humidity: (sensor?.humidity ?? 50) + 1 });

  const decHum = () => applyChange({ humidity: (sensor?.humidity ?? 50) - 1 });

  const setStatus = (s: string) => applyChange({ status: s });

  return (
    <>
      <ViroARSceneNavigator
        autofocus={true}
        // initialScene={{
        //   scene: HelloWorldSceneAR,
        // }}
        initialScene={{
          scene: () => (
            <SensorScene sensor={sensor} forceUpdate={forceUpdateCounter} />
          ),
        }}
        style={styles.f1}
      />
      <OverlayControls
        sensor={sensor}
        onIncTemp={incTemp}
        onDecTemp={decTemp}
        onIncHum={incHum}
        onDecHum={decHum}
        onSetStatus={setStatus}
        onForce={reload}
        onForceUpdateAR={forceUpdateAR}
      />
    </>
  );
};

var styles = StyleSheet.create({
  f1: { flex: 1 },
  helloWorldTextStyle: {
    fontFamily: "Arial",
    fontSize: 30,
    color: "#ffffff",
    textAlignVertical: "center",
    textAlign: "center",
  },
});
