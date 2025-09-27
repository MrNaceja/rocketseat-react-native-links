import { tokens } from "@/theme/tokens";
import { StyleSheet, TextInput, TextInputProps } from "react-native";

export function Input({ ...props }: TextInputProps) {
    return (
        <TextInput
            style={styles.container}
            placeholderTextColor={tokens.colors.gray[500]}
            cursorColor={tokens.colors.green[300]}
            {...props}
        />
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 52,
        borderRadius: tokens.spacing[8],
        borderWidth: 1,
        borderColor: tokens.colors.gray[800],
        backgroundColor: tokens.colors.gray[900],
        paddingHorizontal: tokens.spacing[12],
        color: tokens.colors.gray[100]
    }
})