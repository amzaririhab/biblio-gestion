# TP8 : Gestion d'une bibliothèque 

## Structure

- backend/: API REST Laravel (Eloquent, Form Requests, API Resources, MariaDB)
- frontend/: interface HTML / CSS / JavaScript (`fetch()`)

## Prérequis

PHP 8.2+, Composer, MySQL, VS Code avec l'extension Live Server.

## Installation du backend

bash
cd backend
composer install
cp .env.example .env
php artisan key:generate


Créez une base bibliotheque_db , puis vérifiez dans .env :

___________________
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=bibliotheque_db
DB_USERNAME=root
DB_PASSWORD=
___________________


bash
php artisan migrate
php artisan serve


L'API est disponible sur "http://127.0.0.1:8000/api/livres" 

## Lancer le frontend

Ouvrez "frontend/index.html" avec Live Server . Cette origine est autorisée dans "backend/config/cors.php"

