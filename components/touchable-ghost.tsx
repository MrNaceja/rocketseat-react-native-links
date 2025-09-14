import { tokens } from "@/theme/tokens";
import { Pressable, StyleProp, StyleSheet, ViewStyle, type PressableProps } from "react-native";

interface TouchableGhostProps extends PressableProps {
    style?: StyleProp<ViewStyle>
}
export function TouchableGhost({ children, style, ...pressableProps }: TouchableGhostProps) {
    return (
        <Pressable 
            {...pressableProps} 
            style={({ pressed }) => [
                styles.unpressed,
                pressed && styles.pressed,
                style
            ]}
        >
            {children}
        </Pressable>
    )
}

const styles = StyleSheet.create({
    unpressed: {
        width: 36,
        height: 36,
        borderRadius: tokens.spacing[8],
    },
    pressed: {
        backgroundColor: tokens.colors.gray[800]
    }
})