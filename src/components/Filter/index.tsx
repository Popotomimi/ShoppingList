import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";
import { FilterStatus } from "@/types/FilterStatus";
import { styles } from "./styles";
import { StatusIcon } from "../StatusIcon";

type FilterProps = TouchableOpacityProps & {
  status: FilterStatus;
  isActive: boolean;
};

export function Filter({ status, isActive, ...rest }: FilterProps) {
  return (
    <TouchableOpacity
      style={[styles.container, { opacity: isActive ? 1 : 0.5 }]}
      activeOpacity={0.8}
      {...rest}>
      {/* Agrupando ícone e texto em uma View horizontal */}
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <StatusIcon status={status} />
        <Text style={styles.title}>
          {status === FilterStatus.DONE ? "Comprados" : "Pendentes"}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
