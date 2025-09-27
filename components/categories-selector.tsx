import { Category } from "@/components/category";
import { tokens } from "@/theme/tokens";
import { categories } from "@/utils/constants/category";
import { FlatList, StyleSheet } from "react-native";

interface CategoriesSelectorProps {
    value?: Category["id"],
    onChange?: (value?: Category["id"]) => void
}
export function CategoriesSelector({ value, onChange }: CategoriesSelectorProps) {
    return (
        <FlatList
            data={categories}
            keyExtractor={({ id }) => id}
            renderItem={({ item: { name, icon, id } }) => (
                <Category 
                    name={name} 
                    icon={icon} 
                    isActive={id === value}
                    onPress={() => {
                        onChange?.(id === value ? undefined: id)
                    }}
                />
            )}
            style={styles.container}
            contentContainerStyle={styles.innerList}
            showsHorizontalScrollIndicator
            horizontal
        />
    )
}

const styles = StyleSheet.create({
    container: {
        maxHeight: tokens.spacing[32],
        borderBottomWidth: 1,
        borderBottomColor: tokens.colors.gray[900],
        paddingBottom: tokens.spacing[12]
    },
    innerList: {
        flexDirection: "row",
        paddingHorizontal: tokens.spacing[24],
        gap: tokens.spacing[24],
    }
})