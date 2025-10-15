import { View, Text, TouchableOpacity } from "react-native";
import { SquarePen, Trash2 } from "lucide-react-native";

import { styles } from "./styles";
import { StatusIcon } from "../StatusIcon";
import { FilterStatus } from "@/types/FilterStatus";

type ItemData = {
  id: string;
  status: FilterStatus;
  description: string;
};

type Props = {
  data: ItemData;
  onRemove: () => void;
  onStatus: () => void;
  onEdit: (id: string) => void;
};

export function Item({ data, onStatus, onRemove, onEdit }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity activeOpacity={0.8} onPress={onStatus}>
        <StatusIcon status={data.status} />
      </TouchableOpacity>

      <Text style={styles.description}>{data.description}</Text>

      <TouchableOpacity onPress={() => onEdit(data.id)}>
        <Text style={styles.editText}>
          <SquarePen size={18} color="#4EA8DE" />
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onRemove}>
        <Trash2 size={18} color="#ff00009c" />
      </TouchableOpacity>
    </View>
  );
}
