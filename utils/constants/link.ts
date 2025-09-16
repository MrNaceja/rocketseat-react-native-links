export interface Link {
    title: string
    url: string
}

export const links: Link[] = Array.from({ length: 5 }).map((_, idx) => ({
    title: "Link " + idx + 1,
    url: `https://www.urlalgumsite${idx + 1}.com.br` 
}))