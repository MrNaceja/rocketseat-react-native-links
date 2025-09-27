import { Button } from "@/components/button";
import { CategoriesSelector } from "@/components/categories-selector";
import { Column } from "@/components/column";
import { Input } from "@/components/input";
import { Row } from "@/components/row";
import { TouchableGhost } from "@/components/touchable-ghost";
import { useLinks } from "@/hooks/use-links";
import { tokens } from "@/theme/tokens";
import { MaterialIcons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, ToastAndroid } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateScreen() {
    const [category, setCategory] = useState<Category["id"]>()
    const [title, setTitle] = useState("")
    const [url, setUrl] = useState("")
    const { storeLink } = useLinks()

    const handlePressAdd = async () => {
        if ( !category ) {
            ToastAndroid.show("Selecione uma categoria para o link", ToastAndroid.SHORT)
            return
        }
        
        if ( !title.trim() ) {
            ToastAndroid.show("Informe um título para o link", ToastAndroid.SHORT)
            return
        }

        if ( !url.trim() ) {
            ToastAndroid.show("Informe uma url para o link", ToastAndroid.SHORT)
            return
        }

        try {
            await storeLink({
                id: String(Date.now()),
                title,
                url,
                category
            })
            ToastAndroid.show("Link criado com sucesso!", ToastAndroid.SHORT)
            router.navigate("/")
        }
        catch (e) {
            Alert.alert("Opss", "Ocorreu um erro ao salvar o link.")
            console.error(e)
        }
    }

    return (
        <SafeAreaView style={styles.container}>
            <Column>
                <Row style={styles.header}>
                    <Link href="/" asChild>
                        <TouchableGhost>
                            <MaterialIcons name="arrow-back" size={32} color={tokens.colors.gray[100]} />
                        </TouchableGhost>
                    </Link>
                    <Text style={styles.title}>Criar link</Text>
                </Row>

                <Column style={styles.form}>
                    <Column style={styles.fieldGroup}>
                        <Text style={styles.fieldLabel}>
                            Selecione uma categoria
                        </Text>

                        <CategoriesSelector 
                            value={category}
                            onChange={setCategory}
                        />
                    </Column>
                    <Column style={styles.fieldGroup}>
                        <Text style={styles.fieldLabel}>
                            Título:
                        </Text>

                        <Input 
                            placeholder="O titulo do link..." 
                            value={title}
                            onChangeText={setTitle}  
                            autoCapitalize="words"
                        />
                    </Column>
                    <Column style={styles.fieldGroup}>
                        <Text style={styles.fieldLabel}>
                            URL:
                        </Text>

                        <Input 
                            placeholder="https://algumsite.com" 
                            value={url}
                            onChangeText={setUrl}  
                            keyboardType="email-address"  
                            autoCapitalize="none"
                        />
                    </Column>

                    <Button 
                        label="Adicionar"
                        onPress={handlePressAdd}
                    />
                </Column>
            </Column>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    text: {
        color: "white"
    },
    header: {
        gap: tokens.spacing[12],
        width: "100%",
        alignItems: "center",
        flexDirection: "row",
        paddingHorizontal: tokens.spacing[24],
        paddingVertical: tokens.spacing[16]
    },
    title: {
        color: tokens.colors.gray[100],
        fontSize: 24
    },
    form: {
        paddingHorizontal: tokens.spacing[24],
        paddingTop: tokens.spacing[8],
        gap: tokens.spacing[24]
    },
    fieldGroup: {
        gap: tokens.spacing[8]
    },
    fieldLabel: {
        color: tokens.colors.gray[400],
        fontSize: 14
    },
})