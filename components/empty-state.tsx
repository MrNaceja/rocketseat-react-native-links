import { Column } from "@/components/column";
import { tokens } from "@/theme/tokens";
import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, Text } from "react-native";

interface EmptyStateProps {
    message?: string
}
export function EmptyState({ message = "Não há nada aqui." }: EmptyStateProps) {
    return (
        <Column style={styles.container}>
            <MaterialIcons 
                name="block" 
                color={tokens.colors.gray[600]}
                size={64}    
            />
            <Text style={styles.message}>
                { message }
            </Text>                
        </Column>
    )
}

const styles = StyleSheet.create({
    container: {
        gap: tokens.spacing[12],
        flex: 1,
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: tokens.spacing[24]
    },
    message: {
        color: tokens.colors.gray[500],
        fontSize: 20,
        textAlign: "center",
    }
})