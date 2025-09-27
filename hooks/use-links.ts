import { LinksStorage } from "@/storage/links.storage";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

export function useLinks() {
    const [links, setLinks] = useState<Link[]>([])

    useFocusEffect(useCallback(
        () => { LinksStorage.catch().then(setLinks) },
        /**
         * Tanto quando adicionar quanto quando remover um link, ira buscar novamente...
         */
        [links]
    ))

    const storeLink = useCallback(async (link: Link) => {
        await LinksStorage.store(link)
        setLinks(state => [...state, link])
    }, [])

    const removeLink = useCallback(async (id: Link["id"]) => {
        await LinksStorage.remove(id)
        setLinks(state => [...state.filter(link => link.id !== id)])
    }, [])

    const clear = useCallback(async () => {
        await LinksStorage.clear()
    }, [])

    return {
        links,
        storeLink,
        removeLink,
        clear
    }
}