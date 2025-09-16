import { tokens } from "@/theme/tokens";
import { Pressable, StyleProp, StyleSheet, ViewStyle, type PressableProps } from "react-native";

interface TouchableGhostProps extends PressableProps {
    style?: StyleProp<ViewStyle>
}
export function TouchableGhost({ style, ...pressableProps }: TouchableGhostProps) {
    return (
        <Pressable 
            {...pressableProps} 
            style={({ pressed }) => [
                styles.unpressed,
                pressed && styles.pressed,
                style
            ]}
        />
    )
}

const styles = StyleSheet.create({
    unpressed: {
        padding: tokens.spacing[4],
        borderRadius: tokens.spacing[8],
    },
    pressed: {
        backgroundColor: tokens.colors.gray[800]
    }
})