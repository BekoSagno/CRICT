<?php

// Catalogue métier : projets, textes et fichiers acceptés.

return [

    'project_statuses' => [
        'realise' => 'Projets réalisés',
        'en_cours' => 'Projets en cours',
        'perspectives' => 'Projets en perspectives',
    ],

    'document_types' => [
        'decret' => 'Décret',
        'arrete' => 'Arrêté',
        'note_service' => 'Note de service',
        'decision' => 'Décision',
        'reglement_interieur' => 'Règlement intérieur',
        'code_ethique' => 'Code d\'éthique et de déontologie',
        'manuel_qualite' => 'Manuel qualité',
        'charte_recherche' => 'Charte de la recherche',
    ],

    'file_mimes' => 'pdf,doc,docx,txt,odt,rtf',
    'file_accept' => '.pdf,.doc,.docx,.txt,.odt,.rtf',
    'file_max_kb' => 20480,
];
