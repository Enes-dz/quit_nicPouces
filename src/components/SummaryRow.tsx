import { StyleSheet, Text, View } from "react-native";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export type SummaryItem = {
  label: string;
  value: number | string;
};

type SummaryRowProps = {
  items: SummaryItem[];
};

export default function SummaryRow({ items }: SummaryRowProps) {
  const theme = useTheme();

  return (
    <View style={styles.row}>
      {items.map((item) => (
        <View
          key={item.label}
          style={[
            styles.box,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.value, { color: theme.text }]}>{item.value}</Text>
          <Text style={[styles.label, { color: theme.muted }]}>
            {item.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  box: {
    alignItems: "center",
    borderRadius: Radius.lg,
    borderWidth: 1,
    flex: 1,
    minWidth: 0,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.md,
  },
  value: {
    fontSize: FontSize.hero,
    fontWeight: "700",
  },
  label: {
    fontSize: FontSize.small,
    marginTop: Spacing.xs,
    textAlign: "center",
  },
});
