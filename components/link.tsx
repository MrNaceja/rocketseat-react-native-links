import { TouchableGhost } from "@/components/touchable-ghost";
import { tokens } from "@/theme/tokens";
import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

interface LinkProps {
    title: string,
    url: string,
    onAction?: () => void
}
export function Link({ title, url, onAction }: LinkProps) {
    return (
        <View style={styles.container}>
            <View style={styles.details}>
                <Text numberOfLines={1} style={styles.title}>{title}</Text>
                <Text numberOfLines={1} style={styles.url}>{url}</Text>
            </View>

            <TouchableGhost style={styles.moreAction} onPress={onAction}>
                <MaterialIcons name="more-horiz" color={tokens.colors.gray[100]} size={20} />
            </TouchableGhost>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: tokens.spacing[24],
        paddingVertical: tokens.spacing[12],
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    details: {},
    title: {
        color: tokens.colors.gray[100],
        fontSize: 16,
        fontWeight: "bold"
    },
    url: {
        color: tokens.colors.gray[400]
    },
    moreAction: {
        width: 32,
        height: 32,
        alignItems: "center",
        justifyContent: "center"
    }
})