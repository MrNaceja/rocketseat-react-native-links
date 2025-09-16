import { Row } from "@/components/row";
import { TouchableGhost } from "@/components/touchable-ghost";
import { tokens } from "@/theme/tokens";
import { MaterialIcons } from "@expo/vector-icons";
import { Image, StyleSheet } from "react-native";

export function Header() {
    return (
        <Row style={styles.container}>
            <Image
                source={require("@/assets/images/logo.png")}
                style={styles.logo}
            />
            <TouchableGhost>
                <MaterialIcons name="add" size={36} color={tokens.colors.green[300]}/>
            </TouchableGhost>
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