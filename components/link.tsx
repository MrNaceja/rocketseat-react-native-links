import { Column } from "@/components/column";
import { Row } from "@/components/row";
import { TouchableGhost } from "@/components/touchable-ghost";
import { tokens } from "@/theme/tokens";
import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, Text } from "react-native";

interface LinkProps {
    link: Link,
    onAction?: () => void
}
export function Link({ link, onAction }: LinkProps) {
    return (
        <Row style={styles.container}>
            <Column style={styles.details}>
                <Text numberOfLines={1} style={styles.title}>{link.title}</Text>
                <Text numberOfLines={1} style={styles.url}>{link.url}</Text>
            </Column>

            <TouchableGhost style={styles.moreAction} onPress={onAction}>
                <MaterialIcons name="more-horiz" color={tokens.colors.gray[100]} size={20} />
            </TouchableGhost>
        </Row>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: tokens.spacing[24],
        paddingVertical: tokens.spacing[12],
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