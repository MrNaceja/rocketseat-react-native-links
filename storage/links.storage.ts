import AsyncStorage from "@react-native-async-storage/async-storage"

const LINKS_STORAGE_KEY = "@links-app:links"

export class LinksStorage {
    private constructor() {
        throw new Error("LinksStorege work´s static only.")
    }

    private static async get(): Promise<Link[]> {
        let links: Link[] = []

        try {
            const storedLinks = await AsyncStorage.getItem(LINKS_STORAGE_KEY)
            if (storedLinks) {
                links = JSON.parse(storedLinks)
            }
        }
        catch (e) {
            console.error("LinksStorage::get", e)
            throw e
        }
        finally {
            return links
        }
    }
    private static async set(links: Link[]) {
        try {
            await AsyncStorage.setItem(LINKS_STORAGE_KEY, JSON.stringify(links))
        }
        catch (e) {
            console.error("LinksStorage::set", e)
            throw e
        }
    }

    public static async clear() {
        await this.set([])
    }

    public static async remove(id: Link["id"]) {
        const links = await this.get()
        await this.set([
            ...links.filter(link => link.id !== id)
        ])
    }

    public static async catch(): Promise<Link[]> {
        return this.get()
    }

    public static async store(link: Link) {
        const links = await this.get()

        LinksStorage.set([
            ...links,
            link
        ])
    }
}