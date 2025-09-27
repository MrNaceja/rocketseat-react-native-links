import { Row } from "@/components/row";
import { TouchableGhost } from "@/components/touchable-ghost";
import { useLinks } from "@/hooks/use-links";
import { tokens } from "@/theme/tokens";
import { MaterialIcons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Image, Pressable, StyleSheet } from "react-native";

export function Header() {
    const { clear } = useLinks()

    return (
        <Row style={styles.container}>
            <Pressable
                onPress={clear}
            >
                <Image
                    source={require("@/assets/images/logo.png")}
                    style={styles.logo}
                />
            </Pressable>
            <Link href="/create" asChild>
                <TouchableGhost>
                    <MaterialIcons name="add" size={36} color={tokens.colors.green[300]} />
                </TouchableGhost>
            </Link>
        </Row>
    )
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        alignItems: "center",
        flexDirection: "row",
        padding: tokens.spacing[24],
        justifyContent: "space-between",
    },
    logo: {
        width: 36,
        height: 36,
    }
})