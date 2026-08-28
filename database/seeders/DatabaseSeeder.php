<?php

namespace Database\Seeders;

use App\Models\Department;
use App\Models\News;
use App\Models\OrgChartNode;
use App\Models\PageSection;
use App\Models\Partner;
use App\Models\Project;
use App\Models\Publication;
use App\Models\RegulatoryText;
use App\Models\TeamMember;
use App\Models\Testimonial;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@crict.gov.gn'],
            [
                'name' => 'Super Admin',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        $this->seedSections();
        $this->seedOrgChart();
        $this->seedDepartments();
        $this->seedTeam();
        $this->seedContent();
        $this->seedPartners();
        $this->seedTestimonials();
        $this->seedNews();
    }

    private function seedSections(): void
    {
        $sections = [
            [
                'section_key' => 'hero',
                'title' => 'Centre de Recherche en Informatique et Cyber Technologie',
                'subtitle' => 'République de Guinée',
                'content' => 'Pôle d\'excellence dédié à l\'innovation numérique, la recherche scientifique et la sécurité des systèmes d\'information.',
                'media_url' => null,
                'meta_data' => [
                    'cta_primary' => 'Découvrir le CRICT',
                    'cta_secondary' => 'Explorer nos recherches',
                ],
            ],
            [
                'section_key' => 'director_word',
                'title' => 'Mot du Directeur Général',
                'subtitle' => 'Dr Amara Camara',
                'content' => 'Le CRICT incarne l\'ambition de l\'État guinéen de faire de la science, de la technologie et de l\'innovation numérique des leviers stratégiques du développement durable et de la souveraineté nationale. Ensemble, nous construisons l\'avenir numérique de la Guinée.',
                'media_url' => null,
                'meta_data' => ['role' => 'Directeur Général du CRICT'],
            ],
            [
                'section_key' => 'about',
                'title' => 'À propos du CRICT',
                'subtitle' => 'Institution publique de recherche scientifique',
                'content' => 'Le Centre de Recherche en Informatique et Cyber-Technologie (CRICT) est une institution publique de recherche scientifique, placée sous la tutelle technique du Ministère de l\'Enseignement Supérieur, de la Recherche Scientifique et de l\'Innovation, et sous la tutelle financière du Ministère de l\'Économie et des Finances. Créé par décret présidentiel, le Centre a pour mission de mener des recherches scientifiques et technologiques, de favoriser l\'innovation et le transfert de technologies, de renforcer les capacités nationales en cybersécurité, intelligence artificielle et science des données, et de soutenir la transformation numérique des secteurs publics et privés.',
                'media_url' => null,
                'meta_data' => [
                    'mission' => 'Mener des recherches scientifiques et technologiques, favoriser l\'innovation et le transfert de technologies.',
                    'vision' => 'Faire de la science et de l\'innovation numérique des leviers de développement durable et de souveraineté nationale.',
                    'expertise_title' => 'Domaines d\'expertise',
                    'expertise_subtitle' => 'Quatre piliers scientifiques qui structurent la recherche et l\'innovation du CRICT.',
                    'domains' => [
                        [
                            'name' => 'Informatique et Cybersécurité',
                            'description' => 'Sécurité des SI, cryptographie et résilience numérique.',
                            'icon' => 'shield',
                        ],
                        [
                            'name' => 'Intelligence Artificielle',
                            'description' => 'Apprentissage automatique, vision et aide à la décision.',
                            'icon' => 'brain',
                        ],
                        [
                            'name' => 'Bio-informatique',
                            'description' => 'Analyse de données biologiques et santé numérique.',
                            'icon' => 'dna',
                        ],
                        [
                            'name' => 'Technologies Spatiales et IoT',
                            'description' => 'Objets connectés, télédétection et systèmes embarqués.',
                            'icon' => 'cpu',
                        ],
                    ],
                    'address' => 'Dixinn, Conakry, République de Guinée',
                    'phone' => '(+224) 612 186 456',
                    'email' => 'contact@crict.edu.gn',
                ],
            ],
            [
                'section_key' => 'header',
                'title' => 'CRICT',
                'subtitle' => null,
                'content' => null,
                'media_url' => null,
                'meta_data' => [
                    'site_name' => 'CRICT',
                    'rdv_url' => 'https://ent.crict.edu.gn/modules/rendezvous_dg/public.php',
                ],
            ],
            [
                'section_key' => 'departments',
                'title' => 'Départements & Laboratoires',
                'subtitle' => 'Notre organisation scientifique',
                'content' => 'Le CRICT comprend trois départements techniques et leurs laboratoires de recherche associés.',
                'media_url' => null,
                'meta_data' => null,
            ],
            [
                'section_key' => 'team',
                'title' => 'Notre équipe',
                'subtitle' => 'Direction et responsables',
                'content' => 'Les femmes et les hommes qui portent la mission du CRICT.',
                'media_url' => null,
                'meta_data' => null,
            ],
            [
                'section_key' => 'content_tabs',
                'title' => 'Nos Recherches',
                'subtitle' => 'Réalisations, travaux en cours et perspectives du CRICT',
                'content' => null,
                'media_url' => null,
                'meta_data' => null,
            ],
            [
                'section_key' => 'partners',
                'title' => 'Nos partenaires',
                'subtitle' => 'Institutions et collaborateurs',
                'content' => 'Des partenariats stratégiques pour renforcer la recherche et l\'innovation.',
                'media_url' => null,
                'meta_data' => null,
            ],
            [
                'section_key' => 'testimonials',
                'title' => 'Ce que disent nos partenaires',
                'subtitle' => 'Découvrez les retours authentiques de ceux qui collaborent avec le CRICT',
                'content' => null,
                'media_url' => null,
                'meta_data' => null,
            ],
            [
                'section_key' => 'news',
                'title' => 'Actualités',
                'subtitle' => 'Les dernières nouvelles du CRICT',
                'content' => 'Restez informés des événements, publications et avancées de nos laboratoires.',
                'media_url' => null,
                'meta_data' => null,
            ],
            [
                'section_key' => 'contact',
                'title' => 'Restons en contact',
                'subtitle' => 'Une question ? Notre équipe vous répond',
                'content' => null,
                'media_url' => null,
                'meta_data' => [
                    'phone' => '(+224) 612 186 456',
                    'address' => 'Dixinn, Conakry, République de Guinée',
                    'hours_label' => 'Nous sommes ouverts du lundi au vendredi',
                    'hours' => 'Lun - Ven : 08.00 - 17.00',
                    'email' => 'contact@crict.edu.gn',
                    'email_label' => 'Envoyez-nous un e-mail',
                    'phone_label' => 'Vous avez une question ? Appelez-nous ou retrouvez-nous',
                ],
            ],
            [
                'section_key' => 'footer',
                'title' => 'CRICT',
                'subtitle' => 'Pôle d’excellence dédié à l’innovation numérique, la recherche scientifique et la sécurité des systèmes d’information.',
                'content' => '© 2026 CRICT. Tous droits réservés.',
                'media_url' => null,
                'meta_data' => [
                    'address' => 'Dixinn, Conakry, République de Guinée',
                    'phone' => '(+224) 612 186 456',
                    'email' => 'contact@crict.edu.gn',
                    'facebook_url' => '',
                    'twitter_url' => '',
                    'linkedin_url' => '',
                    'tiktok_url' => '',
                ],
            ],
        ];

        foreach ($sections as $section) {
            PageSection::updateOrCreate(
                ['section_key' => $section['section_key']],
                $section
            );
        }
    }

    private function seedOrgChart(): void
    {
        OrgChartNode::query()->delete();

        $dg = OrgChartNode::create([
            'title' => 'Directeur Général',
            'subtitle' => 'Direction Générale',
            'is_highlight' => true,
            'order' => 1,
        ]);

        OrgChartNode::create([
            'parent_id' => $dg->id,
            'title' => 'DAF',
            'subtitle' => 'Direction Administrative & Financière',
            'order' => 1,
        ]);

        $ss = OrgChartNode::create([
            'parent_id' => $dg->id,
            'title' => 'Secrétaire Scientifique',
            'subtitle' => 'Coordination scientifique',
            'order' => 2,
        ]);

        $dept1 = OrgChartNode::create([
            'parent_id' => $ss->id,
            'title' => 'Département 1',
            'subtitle' => 'Informatique, Bio-info & Cybersécurité',
            'order' => 1,
        ]);
        OrgChartNode::create([
            'parent_id' => $dept1->id,
            'title' => 'Laboratoire',
            'subtitle' => 'Informatique & Cybersécurité',
            'order' => 1,
        ]);

        $dept2 = OrgChartNode::create([
            'parent_id' => $ss->id,
            'title' => 'Département 2',
            'subtitle' => 'IA, Data & Génie Logiciel',
            'order' => 2,
        ]);
        OrgChartNode::create([
            'parent_id' => $dept2->id,
            'title' => 'Laboratoire',
            'subtitle' => 'IA & Science des Données',
            'order' => 1,
        ]);

        $dept3 = OrgChartNode::create([
            'parent_id' => $ss->id,
            'title' => 'Département 3',
            'subtitle' => 'Spatial, Réseaux & IoT',
            'order' => 3,
        ]);
        OrgChartNode::create([
            'parent_id' => $dept3->id,
            'title' => 'Laboratoire',
            'subtitle' => 'Réseaux, IoT & Géo-Info',
            'order' => 1,
        ]);

        OrgChartNode::create([
            'parent_id' => $dg->id,
            'title' => 'Responsable CIAQ',
            'subtitle' => 'Assurance Qualité',
            'order' => 3,
        ]);
    }

    private function seedDepartments(): void
    {
        $data = [
            [
                'name' => 'Informatique, Bio-informatique et Cybersécurité',
                'description' => 'Ce département est dédié à la conduite de recherches innovantes et interdisciplinaires dans trois domaines clés : l\'informatique fondamentale, la bio-informatique et la cybersécurité.',
                'order' => 1,
                'lab' => [
                    'name' => 'Laboratoire de Recherche en Informatique, Bio-informatique et Cybersécurité',
                    'description' => 'Recherches fondamentales en informatique, bio-informatique et cybersécurité pour renforcer la sécurité des systèmes et analyser les données biomédicales.',
                ],
            ],
            [
                'name' => 'Intelligence Artificielle, Science des Données et Génie Logiciel',
                'description' => 'Ce département se concentre sur l\'exploitation de l\'intelligence artificielle et des données massives, ainsi que sur le développement de logiciels adaptés aux besoins locaux.',
                'order' => 2,
                'lab' => [
                    'name' => 'Laboratoire d\'Intelligence Artificielle, Science des Données et Applications',
                    'description' => 'Développement d\'algorithmes d\'IA, exploitation du Big Data et conception de solutions logicielles innovantes.',
                ],
            ],
            [
                'name' => 'Technologies Spatiales, Systèmes Réseaux et Internet des Objets (IoT)',
                'description' => 'Département multidisciplinaire dédié à l\'intégration des technologies spatiales, des infrastructures réseau et des systèmes IoT.',
                'order' => 3,
                'lab' => [
                    'name' => 'Laboratoire des Réseaux, IoT, Systèmes Embarqués et Géo-Informatique',
                    'description' => 'Recherches sur les infrastructures réseau, l\'IoT, les systèmes embarqués et la géo-informatique.',
                ],
            ],
        ];

        foreach ($data as $item) {
            $department = Department::updateOrCreate(
                ['name' => $item['name']],
                [
                    'description' => $item['description'],
                    'order' => $item['order'],
                    'is_active' => true,
                ]
            );

            $department->laboratories()->updateOrCreate(
                ['name' => $item['lab']['name']],
                [
                    'description' => $item['lab']['description'],
                    'order' => 1,
                ]
            );
        }
    }

    private function seedTeam(): void
    {
        $members = [
            [
                'first_name' => 'Amara',
                'last_name' => 'Camara',
                'role' => 'Directeur Général',
                'bio' => 'Dirige la stratégie scientifique et institutionnelle du CRICT.',
                'order' => 1,
            ],
            [
                'first_name' => 'Kadé',
                'last_name' => 'BAH',
                'role' => 'Secrétaire Scientifique',
                'bio' => 'Coordonne les programmes de recherche et les publications scientifiques.',
                'order' => 2,
            ],
            [
                'first_name' => 'Aicha',
                'last_name' => 'Oularé',
                'role' => 'Directrice Administrative et Financière',
                'bio' => 'Assure la gestion administrative, budgétaire et financière du Centre.',
                'order' => 3,
            ],
            [
                'first_name' => 'Thierno Aïssata Hassane',
                'last_name' => 'Condé',
                'role' => 'Responsable CIAQ',
                'bio' => 'Pilote la cellule d\'assurance qualité et l\'amélioration continue.',
                'order' => 4,
            ],
            [
                'first_name' => 'Mamadou',
                'last_name' => 'Diallo',
                'role' => 'Chercheur — Cybersécurité',
                'bio' => 'Travaille sur la sécurisation des infrastructures critiques nationales.',
                'order' => 5,
            ],
            [
                'first_name' => 'Fatoumata',
                'last_name' => 'Sylla',
                'role' => 'Chercheure — Intelligence Artificielle',
                'bio' => 'Développe des modèles d\'IA adaptés aux besoins locaux.',
                'order' => 6,
            ],
            [
                'first_name' => 'Ibrahima',
                'last_name' => 'Sow',
                'role' => 'Ingénieur — IoT & Réseaux',
                'bio' => 'Conçoit des solutions IoT et réseaux pour les laboratoires du CRICT.',
                'order' => 7,
            ],
            [
                'first_name' => 'Aissatou',
                'last_name' => 'Barry',
                'role' => 'Chercheure — Bio-informatique',
                'bio' => 'Analyse des données génomiques et applications en santé numérique.',
                'order' => 8,
            ],
        ];

        foreach ($members as $member) {
            TeamMember::updateOrCreate(
                [
                    'first_name' => $member['first_name'],
                    'last_name' => $member['last_name'],
                ],
                [
                    'role' => $member['role'],
                    'bio' => $member['bio'],
                    'order' => $member['order'],
                    'is_active' => true,
                    'photo_url' => null,
                ]
            );
        }
    }

    private function seedContent(): void
    {
        Project::updateOrCreate(
            ['title' => 'ENTACIG / EDG Money'],
            [
                'description' => 'Plateforme de recherche et de simulation haute performance au service de la transformation numérique.',
                'status' => 'en_cours',
                'website_url' => null,
                'is_featured' => true,
                'order' => 1,
            ]
        );

        Project::updateOrCreate(
            ['title' => 'Espace Numérique de Travail (ENT)'],
            [
                'description' => 'Portail collaboratif des chercheurs et personnels du CRICT.',
                'status' => 'realise',
                'website_url' => 'https://ent.crict.edu.gn/',
                'is_featured' => true,
                'order' => 2,
            ]
        );

        Project::updateOrCreate(
            ['title' => 'Observatoire national des données'],
            [
                'description' => 'Perspective de plateforme d’aide à la décision pour les administrations publiques.',
                'status' => 'perspectives',
                'website_url' => null,
                'is_featured' => false,
                'order' => 3,
            ]
        );

        Publication::updateOrCreate(
            ['title' => 'Recherche Cybersécurité 2026'],
            [
                'type' => 'rapport',
                'description' => 'Rapport technique sur les architectures réseau distribuées et la cybersécurité nationale.',
                'order' => 1,
            ]
        );

        Publication::updateOrCreate(
            ['title' => 'Articles scientifiques'],
            [
                'type' => 'article',
                'description' => 'Production scientifique des laboratoires du CRICT.',
                'order' => 2,
            ]
        );

        RegulatoryText::updateOrCreate(
            ['title' => 'Décret de création du CRICT'],
            [
                'type' => 'decret',
                'description' => 'Document juridique officiel portant création du Centre de Recherche en Informatique et Cyber Technologie.',
                'order' => 1,
            ]
        );
    }

    private function seedPartners(): void
    {
        $partners = ['UGANC', 'ESTH', 'IIFPIDCA', 'ISAU', 'IOAM'];

        foreach ($partners as $index => $name) {
            Partner::updateOrCreate(
                ['name' => $name],
                [
                    'logo_url' => null,
                    'order' => $index + 1,
                    'is_active' => true,
                ]
            );
        }
    }

    private function seedTestimonials(): void
    {
        $items = [
            [
                'author_name' => 'Dr. Mamadou Diallo',
                'author_role' => 'Directeur, Agence Nationale de Cybersécurité',
                'content' => 'Le CRICT représente une avancée majeure pour notre pays dans le domaine de la recherche en technologies de l\'information. Leurs travaux en cybersécurité sont particulièrement pertinents pour renforcer nos infrastructures nationales.',
                'order' => 1,
            ],
            [
                'author_name' => 'Mme Fatoumata Bah',
                'author_role' => 'Ministre de l\'Agriculture',
                'content' => 'Notre collaboration avec le département d\'Intelligence Artificielle du CRICT nous a permis de développer des solutions innovantes pour notre secteur agricole.',
                'order' => 2,
            ],
            [
                'author_name' => 'Prof. Amadou Condé',
                'author_role' => 'Directeur Général, Centre National de Santé',
                'content' => 'Les systèmes IoT développés par le CRICT pour la santé publique ont considérablement amélioré notre capacité à suivre et gérer les épidémies dans les zones rurales.',
                'order' => 3,
            ],
            [
                'author_name' => 'Dr. Aïssatou Touré',
                'author_role' => 'Directrice, Institut National de l\'Environnement',
                'content' => 'Les outils de télédétection et les systèmes d\'information géographique du CRICT ont révolutionné notre approche de la gestion environnementale.',
                'order' => 4,
            ],
            [
                'author_name' => 'M. Ibrahim Camara',
                'author_role' => 'PDG, BioTech Innovations',
                'content' => 'Notre entreprise a bénéficié des recherches avancées du CRICT en bio-informatique. Leur capacité à analyser des données biologiques complexes a accéléré nos projets.',
                'order' => 5,
            ],
        ];

        foreach ($items as $item) {
            Testimonial::updateOrCreate(
                ['author_name' => $item['author_name']],
                [
                    'author_role' => $item['author_role'],
                    'content' => $item['content'],
                    'order' => $item['order'],
                    'is_active' => true,
                ]
            );
        }
    }

    private function seedNews(): void
    {
        $items = [
            [
                'title' => 'Lancement du programme Cybersécurité nationale',
                'excerpt' => 'Le CRICT renforce ses capacités de recherche pour protéger les infrastructures critiques.',
                'content' => 'Le Centre de Recherche en Informatique et Cyber Technologie lance un programme ambitieux dédié à la cybersécurité nationale. Ce programme vise à former des experts, développer des protocoles avancés et accompagner les institutions publiques dans la sécurisation de leurs systèmes d\'information.',
                'image_url' => 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
                'category' => 'Recherche',
                'published_at' => now()->subDays(2),
                'order' => 1,
            ],
            [
                'title' => 'Atelier IA & Agriculture intelligente',
                'excerpt' => 'Une collaboration avec les acteurs du secteur agricole pour des solutions data-driven.',
                'content' => 'Les équipes d\'Intelligence Artificielle du CRICT ont organisé un atelier pratique sur l\'usage des données massives pour l\'agriculture intelligente. Chercheurs, décideurs et partenaires ont échangé sur les cas d\'usage prioritaires pour la Guinée.',
                'image_url' => 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
                'category' => 'Événement',
                'published_at' => now()->subDays(8),
                'order' => 2,
            ],
            [
                'title' => 'Nouveau laboratoire IoT & Géo-Informatique',
                'excerpt' => 'Extension des capacités expérimentales en réseaux, systèmes embarqués et SIG.',
                'content' => 'Le CRICT annonce le renforcement de son laboratoire des Réseaux, IoT, Systèmes Embarqués et Géo-Informatique. De nouveaux équipements permettront d\'accélérer les projets de télédétection, de smart city et de santé connectée.',
                'image_url' => 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
                'category' => 'Institution',
                'published_at' => now()->subDays(15),
                'order' => 3,
            ],
            [
                'title' => 'Publication : architectures réseau distribuées',
                'excerpt' => 'Un rapport technique 2026 sur la résilience des systèmes d\'information.',
                'content' => 'Les chercheurs du département Informatique, Bio-informatique et Cybersécurité publient un rapport technique détaillant les architectures réseau distribuées et les bonnes pratiques de résilience pour les administrations publiques.',
                'image_url' => 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
                'category' => 'Publication',
                'published_at' => now()->subDays(22),
                'order' => 4,
            ],
            [
                'title' => 'Partenariat ENT & transformation numérique',
                'excerpt' => 'L\'Espace Numérique de Travail s\'enrichit de nouveaux services collaboratifs.',
                'content' => 'L\'ENT du CRICT évolue avec de nouveaux modules collaboratifs destinés aux chercheurs, doctorants et partenaires. L\'objectif : fluidifier le partage de connaissances et accélérer la production scientifique.',
                'image_url' => 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
                'category' => 'Innovation',
                'published_at' => now()->subDays(30),
                'order' => 5,
            ],
        ];

        foreach ($items as $item) {
            News::updateOrCreate(
                ['title' => $item['title']],
                array_merge($item, ['is_active' => true])
            );
        }
    }
}
