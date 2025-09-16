import { StyleSheet, View, ViewProps } from "react-native";

interface ColumnProps extends ViewProps {}
export function Column({ style, ...props }: ColumnProps) {
    return <View {...props} style={[styles.column, style]}/>
}

const styles = StyleSheet.create({
    column: {
        flexDirection: "column"
    }
})