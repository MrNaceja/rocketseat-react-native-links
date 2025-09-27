import { Column } from "@/components/column";
import { Row } from "@/components/row";
import { TouchableGhost } from "@/components/touchable-ghost";
import { useLinks } from "@/hooks/use-links";
import { tokens } from "@/theme/tokens";
import { categories } from "@/utils/constants/category";
import { MaterialIcons } from "@expo/vector-icons";
import { Alert, Linking, Modal, Pressable, StyleSheet, Text, ToastAndroid } from "react-native";

interface LinkDetailsModalProps {
    onTriggerClose: () => void,
    linkToDetail?: Link
}
export function LinkDetailsModal({ onTriggerClose, linkToDetail }: LinkDetailsModalProps) {
    const { removeLink } = useLinks()
    const linkCategory = categories.find(category => category.id == linkToDetail?.category)

    const handlePressDelete = () => {
        if (!linkToDetail) return

        Alert.alert("Ação sem volta", "Tem certeza que deseja remover este link?", [
            {
                text: "Sim, prosseguir.",
                onPress() {
                    removeLink(linkToDetail.id)
                    ToastAndroid.show("Link removido com sucesso!", ToastAndroid.SHORT)
                    onTriggerClose()
                },
                isPreferred: true
            },
            {
                text: "Não.",
            }
        ], {
            userInterfaceStyle: "dark"
        })
    }

    const handlePressOpenLinkUrl = async () => {
        if (!linkToDetail) return

        try {
            await Linking.openURL(linkToDetail.url)
        }
        catch(e) {
            Alert.alert("Opss", "Ocorreu um erro ao abrir a url do link.")
            console.error(e)
        }
    }

    return (
        <Modal transparent animationType="slide" visible={!!linkToDetail}>
            <Column style={styles.modal}>
                <Pressable onPress={onTriggerClose} style={styles.backdrop} />
                <Column style={styles.container}>
                    <Row style={styles.header}>
                        <Text style={styles.title}>{linkToDetail?.title}</Text>
                        <TouchableGhost style={styles.closeAction} onPress={onTriggerClose}>
                            <MaterialIcons name="close" size={20} color={tokens.colors.gray[400]} />
                        </TouchableGhost>
                    </Row>
                    <Column style={styles.content}>
                        <Column>
                            <Text style={styles.linkCategory}>{linkCategory?.name}</Text>
                            <Text style={styles.linkUrl}>{linkToDetail?.url}</Text>
                        </Column>
                        <Row style={styles.footer}>
                            <TouchableGhost onPress={handlePressDelete}>
                                <Row style={styles.linkAction}>
                                    <MaterialIcons name="delete" size={20} style={styles.linkActionContent} />
                                    <Text style={styles.linkActionContent}>Deletar</Text>
                                </Row>
                            </TouchableGhost>
                            <TouchableGhost onPress={handlePressOpenLinkUrl}>
                                <Row style={styles.linkAction}>
                                    <MaterialIcons name="language" size={20} style={styles.linkActionContentPrimary} />
                                    <Text style={styles.linkActionContentPrimary}>Abrir</Text>
                                </Row>
                            </TouchableGhost>
                        </Row>
                    </Column>
                </Column>
            </Column>
        </Modal>
    )
}

const styles = StyleSheet.create({
    modal: {
        flex: 1,
        justifyContent: "space-between"
    },
    backdrop: {
        flex: 1,
        backgroundColor: tokens.colors.gray[950],
        opacity: 0.8
    },
    container: {
        backgroundColor: tokens.colors.gray[900],
        borderTopColor: tokens.colors.gray[800],
        borderTopWidth: 1,
        height: "25%",
        padding: tokens.spacing[20]
    },
    content: {
        flex: 1,
        justifyContent: "flex-end",
        gap: tokens.spacing[8]
    },
    header: {
        alignItems: "center",
        justifyContent: "space-between"
    },
    title: {
        color: tokens.colors.gray[100],
        fontSize: 20,
        fontWeight: "bold"
    },
    closeAction: {
        width: 32,
        height: 32,
        alignItems: "center",
        justifyContent: "center"
    },
    linkCategory: {
        color: tokens.colors.gray[300],
        fontSize: 16
    },
    linkUrl: {
        color: tokens.colors.green[300]
    },
    linkAction: {
        gap: tokens.spacing[8],
        padding: tokens.spacing[6]
    },
    linkActionContent: {
        color: tokens.colors.gray[500]
    },
    linkActionContentPrimary: {
        color: tokens.colors.green[300]
    },
    footer: {
        gap: tokens.spacing[12],
        justifyContent: "flex-end"
    }
})