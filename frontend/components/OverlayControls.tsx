import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Sensor } from "./ar/SensorScene";

interface OverlayControlsProps {
  sensor: Sensor | null;
  onIncTemp: () => void;
  onDecTemp: () => void;
  onIncHum: () => void;
  onDecHum: () => void;
  onSetStatus: (status: string) => void;
  onForce: () => void;
  onForceUpdateAR: () => void;
}

export default function OverlayControls({
  sensor,
  onIncTemp,
  onDecTemp,
  onIncHum,
  onDecHum,
  onSetStatus,
  onForce,
  onForceUpdateAR,
}: OverlayControlsProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sensor: {sensor?.id ?? "-"}</Text>
      <Text>Temperatura: {`${sensor?.temperature ?? "-"} °C`}</Text>
      <Text>Humedad: {`${sensor?.humidity ?? "-"} %`}</Text>
      <Text>Estado: {`${sensor?.status ?? "-"} `}</Text>

      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={onDecTemp}>
          <Text>- T°</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={onIncTemp}>
          <Text>+ T°</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={onDecHum}>
          <Text>- H%</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={onIncHum}>
          <Text>+ H%</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={styles.statusBtn}
          onPress={() => onSetStatus("OK")}
        >
          <Text>OK</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.statusBtn}
          onPress={() => onSetStatus("WARN")}
        >
          <Text>WARN</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.statusBtn}
          onPress={() => onSetStatus("ERROR")}
        >
          <Text>ERROR</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.forceBtn} onPress={onForce}>
        <Text>Forzar lectura</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.updateARBtn} onPress={onForceUpdateAR}>
        <Text style={styles.updateARText}>🔄 Actualizar AR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 12,
    left: 12,
    right: 12,
    backgroundColor: "rgba(255,255,255,0.95)",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  title: { fontWeight: "600" },
  row: {
    flexDirection: "row",
    marginTop: 8,
    justifyContent: "space-between",
    width: "100%",
  },
  btn: {
    padding: 8,
    margin: 4,
    minWidth: 64,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    backgroundColor: "#f3f3f3",
  },
  statusBtn: {
    padding: 8,
    margin: 4,
    minWidth: 72,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
  },
  forceBtn: {
    marginTop: 8,
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#666",
  },
  updateARBtn: {
    marginTop: 8,
    padding: 10,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#007AFF",
    backgroundColor: "#007AFF",
  },
  updateARText: {
    color: "#ffffff",
    fontWeight: "600",
  },
});
