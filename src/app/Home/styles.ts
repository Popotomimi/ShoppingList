import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#222",
    paddingTop: 82,
  },
  logo: {
    width: 134,
    height: 34,
  },
  form: {
    width: "100%",
    paddingHorizontal: 16,
    gap: 7,
    marginTop: 42,
  },
  content: {
    flex: 1,
    width: "100%",
    backgroundColor: "#333",
    marginTop: 32,
    padding: 24,
    paddingTop: 32,
    borderTopEndRadius: 24,
    borderTopStartRadius: 24,
  },
  header: {
    width: "100%",
    flexDirection: "row",
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E1E6EC",
    paddingBottom: 12,
  },
  clearButton: {
    marginLeft: "auto",
  },
  clearText: {
    fontSize: 15,
    color: "#c3c3c3",
    fontWeight: 600,
  },
  separetor: {
    borderTopWidth: 1,
    borderColor: "#e1e6ec3a",
    marginTop: 10,
  },
  empty: {
    fontSize: 14,
    color: "#808080",
    textAlign: "center",
    marginTop: 48,
  },
});
