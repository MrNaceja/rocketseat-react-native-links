import { Category } from "@/components/category";
import { Header } from "@/components/header";
import { Link } from "@/components/link";
import { LinkDetailsModal } from "@/components/link-details-modal";
import { tokens } from "@/theme/tokens";
import { categories } from "@/utils/constants/category";
import { links } from "@/utils/constants/link";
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
            <FlatList
                data={links}
                style={styles.linksListContainer}
                contentContainerStyle={styles.linksListContent}
                keyExtractor={(item) => item.url}
                renderItem={({ item: { title, url } }) => (
                    <Link title={title} url={url} />
                )}
            />

            <LinkDetailsModal />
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
    },
    categoriesListContainer: {
        maxHeight: tokens.spacing[32],
        borderBottomWidth: 1,
        borderBottomColor: tokens.colors.gray[900]
    },
    categoriesListContent: {
        flexDirection: "row",
        paddingHorizontal: tokens.spacing[24],
        gap: tokens.spacing[24],
    },
    linksListContainer: {
    },
    linksListContent: {
        paddingVertical: tokens.spacing[24],

    }
})