import { Stack } from "expo-router";
import { View } from "react-native";
import { RafProvider, useRaf } from "../../data/RafContext";

function Navigator() {
  const { tema } = useRaf();

  return (
    <View style={{ flex: 1, backgroundColor: tema.arkaplan }}>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: tema.arkaplan },
          headerTintColor: tema.yazi,
          headerTitleStyle: { fontWeight: "800", color: tema.yazi },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: tema.arkaplan },
        }}
      >
        <Stack.Screen name="index" options={{ title: "NOVA" }} />
        <Stack.Screen name="ekle" options={{ title: "Yeni Eser Ekle" }} />
        <Stack.Screen name="eser/[id]" options={{ title: "Eser Detayı" }} />
      </Stack>
    </View>
  );
}

export default function Layout() {
  return (
    <RafProvider>
      <Navigator />
    </RafProvider>
  );
}