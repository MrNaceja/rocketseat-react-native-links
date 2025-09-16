import { StyleSheet, View, ViewProps } from "react-native";

interface RowProps extends ViewProps {}
export function Row({ style, ...props }: RowProps) {
    return <View {...props} style={[styles.row, style]}/>
}

const styles = StyleSheet.create({
    row: {
        flexDirection: "row"
    }
})