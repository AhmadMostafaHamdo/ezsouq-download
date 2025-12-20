    import { useEffect } from "react";

    export function useSEO({
    title,
    description,
    keywords,
    author,
    og = {},
    }) {
    useEffect(() => {
        if (title) document.title = title;

        const setMeta = (name, content, property = false) => {
        if (!content) return;

        const selector = property
            ? `meta[property="${name}"]`
            : `meta[name="${name}"]`;

        let meta = document.querySelector(selector);
        if (!meta) {
            meta = document.createElement("meta");
            if (property) meta.setAttribute("property", name);
            else meta.setAttribute("name", name);
            document.head.appendChild(meta);
        }
        meta.setAttribute("content", content);
        };

        setMeta("description", description);
        setMeta("keywords", keywords);
        setMeta("author", author);

        setMeta("og:title", og.title, true);
        setMeta("og:description", og.description, true);
        setMeta("og:type", og.type, true);
        setMeta("og:url", og.url, true);
    }, [title, description, keywords, author, og]);
    }
