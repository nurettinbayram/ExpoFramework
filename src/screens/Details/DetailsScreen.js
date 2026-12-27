import { View, Text, StyleSheet } from "react-native";

import COLORS from "../../constants/COLORS";
import SPACING from "../../constants/SPACING";
import AppButton from "../../components/UI/AppButton";
import AppCard from "../../components/UI/AppCard";
import AppIconButton from "../../components/UI/AppIconButton";
import AppInput from "../../components/UI/AppInput";

function DetailsScreen({ route }) {
  const { title, message } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <Text style={styles.message}>{message}</Text>
      <AppButton title="Press" size="sm" />
      <AppCard>
        <Text>Nurettin</Text>
      </AppCard>
      <AppIconButton icon="calendar" />

      <AppInput />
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
