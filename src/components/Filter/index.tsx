import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";
import { FilterStatus } from "@/types/FilterStatus";
import { styles } from "./styles";
import { CircleCheck } from "lucide-react-native";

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
      <CircleCheck size={18} color="#fff" />

      <Text style={styles.title}>
        {status === FilterStatus.DONE ? "Comprados" : "Pendentes"}
      </Text>
    </TouchableOpacity>
  );
}
