import { Category } from "@/components/category";
import { Header } from "@/components/header";
import { Link } from "@/components/link";
import { tokens } from "@/theme/tokens";
import { categories } from "@/utils/constants/category";
import { FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <Header />
        <FlatList 
            data={categories}
            keyExtractor={({ id }) => id}
            renderItem={({ item: { name, icon } }) => (
                <Category name={name} icon={icon} />
            )}
            style={styles.categoriesListContainer}
            contentContainerStyle={styles.categoriesListContent}
            showsHorizontalScrollIndicator
            horizontal
        />

        <Link title="Rocketseat" url="https://www.rocketseat.com.br" onAction={() => console.log("Pressed")}/>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        gap: tokens.spacing[24]
    },
    text: {
        fontWeight: "bold",
        fontSize: 24,
        textAlign: "center",
        color: tokens.colors.gray[100]
    },
    categoriesListContainer: {
        maxHeight: 48,
    },
    categoriesListContent: {
        flexDirection: "row",
        paddingHorizontal: tokens.spacing[24],
        gap: tokens.spacing[24],
    }
})