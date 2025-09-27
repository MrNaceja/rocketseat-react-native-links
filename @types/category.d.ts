import { MaterialIcons } from "@expo/vector-icons"

declare global {
    export interface Category {
        id: string,
        name: string,
        icon: keyof typeof MaterialIcons.glyphMap
    }
}