import {
  ViroARScene,
  ViroAmbientLight,
  ViroFlexView,
  ViroNode,
  ViroText,
} from "@viro-community/react-viro";

export interface Sensor {
  id?: string;
  temperature?: number;
  humidity?: number;
  status?: string;
  location?: string;
  updatedAt?: string;
}

export default function SensorScene({ sensor }: { sensor: Sensor | null }) {
  const text = sensor
    ? `T: ${sensor.temperature} °C\nH: ${sensor.humidity} %\nEstado: ${
        sensor.status
      }\nLugar: ${sensor.location}\nActualizado: ${new Date(
        sensor.updatedAt as string
      ).toLocaleTimeString()}`
    : "Cargando...";

  return (
    <ViroARScene>
      <ViroAmbientLight color="#FFFFFF" />
      <ViroNode position={[0, -0.5, -1.2]} dragType="FixedToWorld">
        <ViroFlexView
          style={{
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
          rotation={[-25, 0, 0]}
          width={0.6}
          height={0.35}
        >
          <ViroText
            text={text}
            width={0.55}
            height={0.3}
            style={{
              fontSize: 28,
              color: "#000000",
            }}
          />
        </ViroFlexView>
      </ViroNode>
    </ViroARScene>
  );
}
