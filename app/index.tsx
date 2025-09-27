import { CategoriesSelector } from "@/components/categories-selector";
import { Header } from "@/components/header";
import { Link } from "@/components/link";
import { LinkDetailsModal } from "@/components/link-details-modal";
import { tokens } from "@/theme/tokens";
import { categories, Category } from "@/utils/constants/category";
import { links } from "@/utils/constants/link";
import { useState } from "react";
import { FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
    const [categoryFilter, setCategoryFilter] = useState<Category["id"]|undefined>(categories.at(0)?.id)

    return (
        <SafeAreaView style={styles.container}>
            <Header />
            <CategoriesSelector 
                value={categoryFilter}
                onChange={setCategoryFilter}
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
    linksListContainer: {
    },
    linksListContent: {
        paddingVertical: tokens.spacing[24],

    }
})