import { tokens } from "@/theme/tokens";
import { MaterialIcons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, View } from "react-native";

export function Header() {
    return (
        <View style={styles.container}>
            <Image
                source={require("@/assets/images/logo.png")}
                style={styles.logo}
            />
            <Pressable style={({ pressed }) => [styles.addAction, pressed && styles.addActionPressed]}>
                <MaterialIcons name="add" size={36} color={tokens.colors.green[300]}/>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        alignItems: "center",
        flexDirection: "row",
        padding: tokens.spacing[12],
        justifyContent: "space-between",
    },
    logo: {
        width: 36,
        height: 36,
    },
    addAction: {
        width: 36,
        height: 36,
        borderRadius: tokens.spacing[8],
    },
    addActionPressed: {
        backgroundColor: tokens.colors.gray[800]
    }
})