import React, { useState, useEffect } from "react";
import {
  ViroARScene,
  ViroAmbientLight,
  ViroFlexView,
  ViroNode,
  ViroText,
} from "@reactvision/react-viro";

export interface Sensor {
  id?: string;
  temperature?: number;
  humidity?: number;
  status?: string;
  location?: string;
  updatedAt?: string;
}

export default function SensorScene({
  sensor,
  forceUpdate,
}: {
  sensor: Sensor;
  forceUpdate?: number; // Prop para forzar actualización
}) {
  // Estado para la posición del nodo
  const [position, setPosition] = useState<[number, number, number]>([
    0, -0.5, -1.2,
  ]);

  // Estado para el texto que se fuerza a actualizar
  const [displayText, setDisplayText] = useState("Iniciando...");

  // Estado para forzar re-render del ViroText
  const [textKey, setTextKey] = useState(0);

  // Función para generar el texto
  const generateText = () => {
    console.log("generateText called, sensor:", sensor);
    const isLoaded =
      sensor &&
      (sensor.temperature !== undefined || sensor.humidity !== undefined);

    let text = "Cargando datos...";
    if (isLoaded) {
      // Versión muy simplificada
      const temp = sensor.temperature ?? "N/A";
      const hum = sensor.humidity ?? "N/A";

      text = `Temp: ${temp}C\nHumedad: ${hum}%`;
    }
    console.log("Generated text:", text);
    console.log("Text length:", text.length);
    console.log("isloaded", isLoaded);
    return text;
  };

  // Efecto para actualizar el texto cuando cambien los datos del sensor
  useEffect(() => {
    console.log("Sensor changed useEffect triggered, sensor:", sensor);
    const newText = generateText();
    setDisplayText(newText);
    setTextKey((prev) => prev + 1); // Forzar re-render
    console.log("Display text set to:", newText);
  }, [sensor]);

  // Efecto para forzar actualización cuando cambie forceUpdate
  useEffect(() => {
    if (forceUpdate !== undefined) {
      console.log("Force update triggered:", forceUpdate);
      const newText = generateText();
      setDisplayText(newText);
      setTextKey((prev) => prev + 1); // Forzar re-render
      console.log("Force update - Display text set to:", newText);
    }
  }, [forceUpdate]);

  // Debug effect para ver cambios en displayText
  useEffect(() => {
    console.log("displayText changed to:", displayText);
    console.log("textKey changed to:", textKey);
  }, [displayText, textKey]);

  // Handler para drag
  const handleDrag = (newPos: [number, number, number]) => {
    setPosition(newPos);
  };

  // Función para renderizar el texto de forma condicional
  const renderText = () => {
    console.log("renderText called with:", displayText, "key:", textKey);
    return (
      <ViroText
        key={`text-${textKey}-${Date.now()}`}
        text={displayText}
        width={0.9}
        height={0.5}
        style={{
          fontSize: 24,
          color: "#ffffff",
          fontFamily: "Arial",
          textAlign: "center",
          textAlignVertical: "center",
        }}
      />
    );
  };

  return (
    <ViroARScene>
      <ViroAmbientLight color="#ffffff" intensity={200} />
      <ViroNode
        key={`node-${textKey}`}
        position={position}
        dragType="FixedToWorld"
        onDrag={handleDrag}
      >
        <ViroFlexView
          style={{
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
          rotation={[-25, 0, 0]}
          width={1.0}
          height={0.6}
        >
          {renderText()}
        </ViroFlexView>
      </ViroNode>
    </ViroARScene>
  );
}
