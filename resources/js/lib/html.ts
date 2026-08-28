/**
 * Retire les balises HTML et décode les entités pour un affichage texte.
 */
export function stripHtml(html: string | null | undefined): string {
    if (!html) return '';

    if (typeof DOMParser !== 'undefined') {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
    }

    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}
