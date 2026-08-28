<?php

// Pages et sections éditables du backoffice CRICT.

return [
    'editorial_pages' => [
        ['key' => 'hero', 'label' => 'Accueil', 'description' => 'Bannière : titre, slogan et les 2 boutons (Découvrir / Recherches)'],
        ['key' => 'director_word', 'label' => 'Mot du Directeur', 'description' => 'Photo à gauche, citation à droite — nom, rôle et portrait'],
        ['key' => 'about', 'label' => 'À propos & identité', 'description' => 'Présentation, mission, vision et domaines d\'expertise'],
        ['key' => 'header', 'label' => 'En-tête', 'description' => 'Lien de rendez-vous du menu (le logo et le menu sont fixes)'],
        ['key' => 'contact', 'label' => 'Contact', 'description' => 'Coordonnées, horaires et prise de rendez-vous'],
        ['key' => 'footer', 'label' => 'Pied de page', 'description' => '4 colonnes : accroche, coordonnées, réseaux sociaux et copyright'],
    ],

    'section_intros' => [
        ['key' => 'departments', 'label' => 'Intro — Départements', 'description' => 'Titre au-dessus des cartes départements', 'crud_route' => 'admin.departments.index', 'crud_label' => 'Gérer les départements'],
        ['key' => 'team', 'label' => 'Intro — Équipe', 'description' => 'Titre de la section équipe / organigramme', 'crud_route' => 'admin.team.index', 'crud_label' => 'Gérer les membres'],
        [
            'key' => 'content_tabs',
            'label' => 'Intro — Nos Recherches',
            'description' => 'Titre de la section unifiée (Projets, Textes & documents, Publications)',
            'crud_route' => 'admin.projects.index',
            'crud_label' => 'Gérer les projets',
            'extra_links' => [
                ['route' => 'admin.regulatory-texts.index', 'label' => 'Gérer les textes'],
                ['route' => 'admin.publications.index', 'label' => 'Gérer les publications'],
            ],
        ],
        ['key' => 'partners', 'label' => 'Intro — Partenaires', 'description' => 'Titre au-dessus du carrousel partenaires', 'crud_route' => 'admin.partners.index', 'crud_label' => 'Gérer les partenaires'],
        ['key' => 'testimonials', 'label' => 'Intro — Témoignages', 'description' => 'Titre de la section témoignages', 'crud_route' => 'admin.testimonials.index', 'crud_label' => 'Gérer les témoignages'],
        ['key' => 'news', 'label' => 'Intro — Actualités', 'description' => 'Titre au-dessus des actualités', 'crud_route' => 'admin.news.index', 'crud_label' => 'Gérer les actualités'],
    ],

    'section_keys' => [
        'hero',
        'director_word',
        'about',
        'header',
        'contact',
        'footer',
        'departments',
        'team',
        'content_tabs',
        'partners',
        'testimonials',
        'news',
    ],

    'labels' => [
        'hero' => 'Accueil',
        'director_word' => 'Mot du Directeur',
        'about' => 'À propos & identité',
        'header' => 'En-tête',
        'contact' => 'Contact',
        'footer' => 'Pied de page',
        'departments' => 'Intro — Départements',
        'team' => 'Intro — Équipe',
        'content_tabs' => 'Intro — Nos Recherches',
        'partners' => 'Intro — Partenaires',
        'testimonials' => 'Intro — Témoignages',
        'news' => 'Intro — Actualités',
    ],

    'domain_icons' => [
        'shield' => 'Cybersécurité',
        'brain' => 'Intelligence artificielle',
        'dna' => 'Bio-informatique',
        'cpu' => 'Technologies / IoT',
    ],
];
