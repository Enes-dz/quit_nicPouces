/*
 * Navigator tree
 *
 * Root Stack
 * ├─ (tabs)                       header hidden; native tab bar
 * │  ├─ (journal)                 Stack: index (/) and journal/[id]
 * │  └─ progress                  Stack: index (/progress)
 * ├─ new-entry                    modal over the tabs
 * ├─ about                        rooted outside the tabs
 * └─ +not-found                   fallback for unknown addresses
 */
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { useHeaderOptions } from "@/hooks/use-header-options";

export const unstable_settings = {
  initialRouteName: "(tabs)",
} as const;

export default function RootLayout() {
  const headerOptions = useHeaderOptions();

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="new-entry"
          options={{ presentation: "modal", title: "New entry" }}
        />
        <Stack.Screen
          name="edit-entry/[id]"
          options={{ presentation: "modal", title: "Edit entry" }}
        />
        <Stack.Screen name="about" options={{ title: "About" }} />
        <Stack.Screen name="+not-found" options={{ title: "Not found" }} />
      </Stack>
    </>
  );
}
