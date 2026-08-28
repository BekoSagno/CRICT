# CRICT Platform

Refonte du site institutionnel du **Centre de Recherche en Informatique et Cyber Technologie (CRICT)** — République de Guinée.

Site de référence : [https://www.crict.edu.gn/](https://www.crict.edu.gn/)

## Stack

- **Laravel 11** + **Inertia.js** + **React (TypeScript)** + **Tailwind CSS**
- **MySQL 8** (ou SQLite en local)
- **Framer Motion** + **Lucide React**
- Monolithe sur un seul port (`http://localhost:8000`)

## Fonctionnalités

- Landing publique en **8 fenêtres** (Hero → Témoignages)
- Contenu **100 % dynamique** (BDD + back-office)
- Admin : édition des sections + journal d’**audit logs**
- Lien ENT : [https://ent.crict.edu.gn/](https://ent.crict.edu.gn/)

## Prérequis

- PHP 8.2+
- Composer
- Node.js 18+
- MySQL 8 (recommandé) ou SQLite

## Installation

```bash
cd crict-platform

composer install
cp .env.example .env
php artisan key:generate

npm install
```

### Base de données

**Option A — SQLite (rapide en local)**  
Déjà configuré par défaut dans `.env` (`DB_CONNECTION=sqlite`).

**Option B — MySQL**

Dans `.env` :

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=crict
DB_USERNAME=root
DB_PASSWORD=
```

Créez la base `crict`, puis :

```bash
php artisan migrate --seed
```

## Lancement

Terminal 1 — assets :

```bash
npm run dev
```

Terminal 2 — serveur Laravel :

```bash
php artisan serve --port=8000
```

- Site public : [http://localhost:8000/](http://localhost:8000/)
- Connexion admin : [http://localhost:8000/login](http://localhost:8000/login)
- Édition des fenêtres : [http://localhost:8000/admin/sections](http://localhost:8000/admin/sections)
- Audit logs : [http://localhost:8000/admin/audit-logs](http://localhost:8000/admin/audit-logs)

### Compte admin (seed)

- Email : `admin@crict.gov.gn`
- Mot de passe : `password`

## Structure utile

```
app/Http/Controllers/HomeController.php
app/Http/Controllers/Admin/
app/Models/
app/Traits/Auditable.php
resources/js/Pages/Home.tsx
resources/js/Pages/Admin/
routes/web.php
```

## Production

```bash
npm run build
php artisan config:cache
php artisan route:cache
```
