import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import FilterChip from "@/components/FilterChip";
import JournalEntryCard from "@/components/JournalEntryCard";
import LoadingState from "@/components/LoadingState";
import SummaryRow from "@/components/SummaryRow";
import { FontSize, Spacing } from "@/constants/theme";
import { fetchJournalEntries } from "@/data/api";
import { useTheme } from "@/hooks/use-theme";
import { getEntryIntensity } from "@/lib/journalEntry";
import type { JournalEntry } from "@/types";

type Filter = "all" | "check-ins" | "cravings";
type Sort = "newest" | "strongest";

const filterLabels: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "check-ins", label: "Check-ins" },
  { value: "cravings", label: "Cravings" },
];

const sortLabels: { value: Sort; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "strongest", label: "Strongest" },
];

function Separator() {
  return <View style={styles.separator} />;
}

export default function JournalScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { width } = useWindowDimensions();

  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");
  const [refreshing, setRefreshing] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("newest");

  useFocusEffect(
    useCallback(() => {
      let ignore = false;

      async function load() {
        setStatus("loading");

        try {
          const data = await fetchJournalEntries();
          if (!ignore) {
            setEntries(data);
            setStatus("ready");
          }
        } catch {
          if (!ignore) {
            setStatus("error");
          }
        }
      }

      load();

      return () => {
        ignore = true;
      };
    }, [attempt]),
  );

  const retry = () => {
    setStatus("loading");
    setAttempt((current) => current + 1);
  };

  const refresh = async () => {
    setRefreshing(true);

    try {
      const data = await fetchJournalEntries();
      setEntries(data);
      setStatus("ready");
    } catch {
      if (entries.length === 0) {
        setStatus("error");
      }
    } finally {
      setRefreshing(false);
    }
  };

  const confirmDelete = (entry: JournalEntry) => {
    Alert.alert(
      entry.kind === "check-in" ? "Delete check-in?" : "Delete craving?",
      "This entry will be removed from your journal.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () =>
            setEntries((current) =>
              current.filter((item) => item.id !== entry.id),
            ),
        },
      ],
    );
  };

  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = Math.max(
    0,
    Math.floor(
      (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns,
    ),
  );

  const summary = entries.reduce(
    (totals, entry) => {
      if (entry.kind === "check-in") {
        totals.checkIns += 1;
      } else {
        totals.cravings += 1;
        if (entry.craving.outcome === "passed") {
          totals.passed += 1;
        }
      }
      return totals;
    },
    { checkIns: 0, cravings: 0, passed: 0 },
  );

  const visibleEntries = entries
    .filter((entry) => {
      if (filter === "all") return true;
      if (filter === "check-ins") return entry.kind === "check-in";
      return entry.kind === "craving";
    })
    .sort((a, b) => {
      if (sort === "newest") {
        return b.occurredAt.localeCompare(a.occurredAt);
      }

      return (
        getEntryIntensity(b) - getEntryIntensity(a) ||
        b.occurredAt.localeCompare(a.occurredAt)
      );
    });

  const emptyCopy =
    filter === "check-ins"
      ? {
          title: "No check-ins yet",
          message: "Your daily reflections will appear here.",
        }
      : filter === "cravings"
        ? {
            title: "No cravings logged yet",
            message: "Open SOS when an urge hits and it will appear here.",
          }
        : {
            title: "No journal entries yet",
            message: "Your check-ins and cravings will appear here.",
          };

  const listEmpty =
    status === "loading" ? (
      <LoadingState />
    ) : status === "error" ? (
      <ErrorState onRetry={retry} />
    ) : (
      <EmptyState title={emptyCopy.title} message={emptyCopy.message} />
    );

  const header = (
    <View style={styles.header}>
      <Text style={[styles.count, { color: theme.muted }]}>
        {entries.length} entries
      </Text>

      <SummaryRow
        items={[
          { value: summary.checkIns, label: "check-ins" },
          { value: summary.cravings, label: "cravings" },
          { value: summary.passed, label: "passed" },
        ]}
      />

      <View style={styles.chipRow}>
        {filterLabels.map((item) => (
          <FilterChip
            key={item.value}
            label={item.label}
            onPress={() => setFilter(item.value)}
            selected={filter === item.value}
          />
        ))}
      </View>

      <View style={styles.chipRow}>
        {sortLabels.map((item) => (
          <FilterChip
            key={item.value}
            label={item.label}
            onPress={() => setSort(item.value)}
            selected={sort === item.value}
          />
        ))}
      </View>
    </View>
  );

  return (
    <FlatList
      key={columns}
      columnWrapperStyle={columns > 1 ? styles.columnWrapper : undefined}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: insets.bottom + Spacing.xl },
      ]}
      data={status === "ready" ? visibleEntries : []}
      ItemSeparatorComponent={Separator}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={listEmpty}
      ListHeaderComponent={header}
      ListHeaderComponentStyle={styles.headerSpacing}
      numColumns={columns}
      onRefresh={refresh}
      refreshing={refreshing}
      renderItem={({ item }) => (
        <JournalEntryCard
          entry={item}
          onLongPress={() => confirmDelete(item)}
          onPress={() =>
            router.push({
              pathname: "/journal/[id]",
              params: { id: item.id },
            })
          }
          style={{ width: cardWidth }}
        />
      )}
      showsVerticalScrollIndicator={false}
      style={[styles.screen, { backgroundColor: theme.background }]}
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: Spacing.md,
  },
  header: {
    gap: Spacing.md,
  },
  headerSpacing: {
    marginBottom: Spacing.md,
  },
  count: {
    fontSize: FontSize.small,
    fontWeight: "600",
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  columnWrapper: {
    gap: Spacing.md,
  },
  separator: {
    height: Spacing.md,
  },
});
