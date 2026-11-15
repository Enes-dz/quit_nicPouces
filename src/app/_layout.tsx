import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        contentStyle: { backgroundColor: "#FBF8F1" },
        headerShadowVisible: false,
        headerStyle: { backgroundColor: "#FBF8F1" },
        headerTintColor: "#1E2A27",
      }}
    >
      <Stack.Screen name="index" options={{ title: "My journal" }} />
    </Stack>
  );
}
