import { Image, View, TouchableOpacity, Text, FlatList } from "react-native";
import { styles } from "./styles";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Filter } from "@/components/Filter";
import { FilterStatus } from "@/types/FilterStatus";
import { Item } from "@/components/Item";
import { useState } from "react";

const FILTER_STATUS: FilterStatus[] = [FilterStatus.DONE, FilterStatus.PENDING];
const ITEMS = [
  { id: "1", status: FilterStatus.DONE, description: "Café" },
  { id: "2", status: FilterStatus.PENDING, description: "Macarrão" },
  { id: "3", status: FilterStatus.DONE, description: "Arroz" },
  { id: "4", status: FilterStatus.PENDING, description: "Feijão" },
  { id: "5", status: FilterStatus.PENDING, description: "Batata" },
  { id: "6", status: FilterStatus.DONE, description: "Suco" },
];

export function Home() {
  const [filter, setFilter] = useState(FilterStatus.PENDING);

  return (
    <View style={styles.container}>
      <Image style={styles.logo} source={require("@/assets/logo.png")} />

      <View style={styles.form}>
        <Input placeholder="Adicionar item" />

        <Button text="Adicionar" />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          {FILTER_STATUS.map((status) => (
            <Filter
              key={status}
              status={status}
              isActive={status === filter}
              onPress={() => setFilter(status)}
            />
          ))}
          <TouchableOpacity style={styles.clearButton}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={ITEMS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Item
              data={item}
              onRemove={() => console.log("Remover")}
              onStatus={() => console.log("Mudar Status")}
            />
          )}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separetor}> </View>}
          ListEmptyComponent={() => (
            <Text style={styles.empty}>Nenhum texto aqui.</Text>
          )}
        />
      </View>
    </View>
  );
}
