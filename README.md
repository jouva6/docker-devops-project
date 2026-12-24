# Docker DevOps Project – Node.js + Nginx + PostgreSQL

Projet portfolio Junior DevOps / SysAdmin.

Application multi-conteneurs déployée avec **Docker** et **Docker Compose** sur une VM Ubuntu (Vagrant).

## Architecture

| Service   | Technologie     | Rôle                      | Port |
|-----------|-----------------|---------------------------|------|
| web       | Nginx           | Reverse proxy             | 80   |
| app       | Node.js + Express | Backend API             | 3000 |
| db        | PostgreSQL 15   | Base de données           | 5432 |
| adminer   | Adminer         | Interface d'administration BDD | 8080 |

## Fonctionnalités

- Application Node.js connectée à PostgreSQL
- Reverse proxy Nginx
- Base de données persistante (volume Docker)
- Interface Adminer pour gérer la BDD
- Déploiement en une commande avec Docker Compose

## Prérequis

- Vagrant
- VirtualBox
- Docker + Docker Compose

## Lancement du projet

```bash
# Démarrer la VM
vagrant up
vagrant ssh

# Aller dans le projet
cd ~/docker-project

# Lancer les conteneurs
docker compose up -d --build
