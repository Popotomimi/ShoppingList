import { Text } from "react-native";
import { TouchableOpacity, TouchableOpacityProps } from "react-native";
import { styles } from "./styles";

type ButtonProps = TouchableOpacityProps & {
  text: string;
};

export function Button({ text, ...rest }: ButtonProps) {
  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.5} {...rest}>
      <Text style={styles.title}>{text}</Text>
    </TouchableOpacity>
  );
}
