import { tokens } from "@/theme/tokens";
import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from "react-native";

interface ButtonProps extends TouchableOpacityProps {
    label: string
}
export function Button({ style, label, disabled,...props }: ButtonProps) {
    return (
        <TouchableOpacity
            {...props}
            style={[
                styles.container,
                disabled && styles.containerDisabled
            ]}
            activeOpacity={0.8}
            disabled={disabled}
        >
            <Text style={[styles.label, disabled && styles.labelDisabled]}>{label}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        height: 52,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: tokens.colors.green[300],
        borderRadius: tokens.spacing[6]
    },
    containerDisabled: {
        backgroundColor: tokens.colors.gray[800],
    },
    label: {
        color: tokens.colors.gray[950],
        fontSize: 20,
    },
    labelDisabled: {
        color: tokens.colors.gray[600],
    }
})