import { Category } from "@/utils/constants/category"

declare global {
    export interface Link {
        id: string,
        title: string
        url: string,
        category: Category["id"]
    }
}
