import { tokens } from "@/theme/tokens";
import { Stack } from "expo-router";

export default function RootLayout() {
    return (
        <Stack 
            screenOptions={{
                headerShown: false,
                contentStyle: {
                    backgroundColor: tokens.colors.gray[950]
                },
                animation: "ios_from_right",
            }}
        />
    )
}