import { Row } from "@/components/row";
import { tokens } from "@/theme/tokens";
import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, type PressableProps } from "react-native";

interface CategoryProps extends PressableProps {
    name: string,
    icon: keyof typeof MaterialIcons.glyphMap,
    isSelected?: boolean
}
export function Category({ name, icon, isSelected = false, ...pressableProps }: CategoryProps) {
    const color = {
        "true": tokens.colors.green[300],
        "false": tokens.colors.gray[400]
    }[String(isSelected)]

    return (
        <Pressable {...pressableProps}>
            <Row style={styles.container}>
                <MaterialIcons name={icon} size={20} color={color} />
                <Text style={[styles.text, { color }]}>{name}</Text>
            </Row>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
        gap: tokens.spacing[12]
    },
    text: {
        color: tokens.colors.gray[400]
    }
})