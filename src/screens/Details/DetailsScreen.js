import { View, Text, StyleSheet } from "react-native";

import COLORS from "../../constants/COLORS";
import SPACING from "../../constants/SPACING";

function DetailsScreen({ route }) {
  const { title, message } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

export default DetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background.secondary,
    padding: SPACING.lg,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.primary.main,
    marginBottom: SPACING.md,
  },

  message: {
    fontSize: 16,
    color: COLORS.text.secondary,
  },
});
