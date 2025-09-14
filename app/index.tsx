import { Header } from "@/components/header";
import { tokens } from "@/theme/tokens";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <Header />
            <Text style={styles.text}>Hello world!</Text>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    text: {
        fontWeight: "bold",
        fontSize: 24,
        textAlign: "center",
        color: tokens.colors.gray[100]
    }
})