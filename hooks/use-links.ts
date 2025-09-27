import { LinksStorage } from "@/storage/links.storage";
import { Link } from "@/utils/constants/link";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

export function useLinks() {
    const [links, setLinks] = useState<Link[]>([])

    useFocusEffect(useCallback(
        () => { LinksStorage.catch().then(setLinks) },
        []
    ))

    const mutate = useCallback(async (link: Link) => {
        await LinksStorage.store(link)
        setLinks(state => [...state, link])
    }, [])

    const clear = useCallback(async () => {
        await LinksStorage.clear()
    }, [])

    return {
        links,
        mutate,
        clear
    }
}