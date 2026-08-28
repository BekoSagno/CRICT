export const projectStatuses = {
    realise: 'Projets réalisés',
    en_cours: 'Projets en cours',
    perspectives: 'Projets en perspectives',
} as const;

export type ProjectStatus = keyof typeof projectStatuses;

export const documentTypes = {
    decret: 'Décret',
    arrete: 'Arrêté',
    note_service: 'Note de service',
    decision: 'Décision',
    reglement_interieur: 'Règlement intérieur',
    code_ethique: 'Code d’éthique et de déontologie',
    manuel_qualite: 'Manuel qualité',
    charte_recherche: 'Charte de la recherche',
} as const;

export type DocumentType = keyof typeof documentTypes;

export const fileAccept = '.pdf,.doc,.docx,.txt,.odt,.rtf';

export function downloadLabel(url: string | null | undefined): string {
    if (!url) {
        return 'Télécharger';
    }

    const ext = url.split('?')[0].split('.').pop()?.toLowerCase();
    const labels: Record<string, string> = {
        pdf: 'Télécharger le PDF',
        doc: 'Télécharger le Word',
        docx: 'Télécharger le Word',
        txt: 'Télécharger le texte',
        odt: 'Télécharger le document',
        rtf: 'Télécharger le document',
    };

    return labels[ext ?? ''] ?? 'Télécharger le fichier';
}
