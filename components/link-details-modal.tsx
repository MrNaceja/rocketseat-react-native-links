import { Column } from "@/components/column";
import { Row } from "@/components/row";
import { TouchableGhost } from "@/components/touchable-ghost";
import { tokens } from "@/theme/tokens";
import { MaterialIcons } from "@expo/vector-icons";
import { Modal, StyleSheet, Text } from "react-native";

export function LinkDetailsModal() {
    return (
        <Modal visible={false} transparent>
            <Column style={styles.modal}>
                <Column style={styles.container}>
                    <Row style={styles.header}>
                        <Text style={styles.title}>Titulo do Link</Text>
                        <TouchableGhost style={styles.closeAction}>
                            <MaterialIcons name="close" size={20} color={tokens.colors.gray[400]} />
                        </TouchableGhost>
                    </Row>
                    <Column style={styles.content}>
                        <Column>
                            <Text style={styles.linkCategory}>Categoria Link</Text>
                            <Text style={styles.linkUrl}>https://www.urllink.com.br</Text>
                        </Column>
                        <Row style={styles.footer}>
                            <TouchableGhost>
                                <Row style={styles.linkAction}>
                                    <MaterialIcons name="delete" size={20} style={styles.linkActionContent} />
                                    <Text style={styles.linkActionContent}>Deletar</Text>
                                </Row>
                            </TouchableGhost>
                            <TouchableGhost>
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
        justifyContent: "flex-end"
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