import { CategoriesSelector } from "@/components/categories-selector";
import { EmptyState } from "@/components/empty-state";
import { Header } from "@/components/header";
import { Link } from "@/components/link";
import { LinkDetailsModal } from "@/components/link-details-modal";
import { useLinks } from "@/hooks/use-links";
import { tokens } from "@/theme/tokens";
import { categories } from "@/utils/constants/category";
import { useState } from "react";
import { FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
    const [categoryFilter, setCategoryFilter] = useState<Category["id"]|undefined>(categories.at(0)?.id)
    const { links } = useLinks()

    const linksByCategory = links.filter(link => link.category == categoryFilter)

    return (
        <SafeAreaView style={styles.container}>
            <Header />
            <CategoriesSelector 
                value={categoryFilter}
                onChange={setCategoryFilter}
            />
            <FlatList
                data={linksByCategory}
                contentContainerStyle={styles.linksListContent}
                keyExtractor={(item) => item.url}
                renderItem={({ item: { title, url } }) => (
                    <Link title={title} url={url} />
                )}
                ListEmptyComponent={(
                    <EmptyState 
                        message="Não há links cadastrados nesta categoria."
                    />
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
    linksListContent: {
        paddingVertical: tokens.spacing[24],
        flex: 1,
    }
})