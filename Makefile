.PHONY: help setup dev dev-push up down logs build reset seed migrate

help:           ## list commands
	@grep -E '^[a-z-]+:.*##' $(MAKEFILE_LIST) | sed 's/:.*##/ -/'

setup:          ## first run on a new machine: create .env from .env.example if missing, then build + start everything in Docker
	node -e "const f=require('fs');if(f.existsSync('.env'))console.log('.env exists, keeping it');else{f.copyFileSync('.env.example','.env');console.log('Created .env from .env.example (edit secrets before deploying)')}"
	docker compose --profile app up -d --build
	@echo Ready: http://localhost:3100  admin: http://localhost:3100/admin

dev:            ## local dev: Postgres in Docker + site & admin with hot reload (http://localhost:3100, /admin). Starts in seconds.
	docker compose up -d --wait postgres
	node --env-file=.env scripts/ensure-db.mjs
	pnpm dev

dev-push:       ## like dev, but auto-syncs the DB schema from the code (SLOW, ~5 min; only while you are changing fields)
	docker compose up -d --wait postgres
	DB_PUSH=true pnpm dev

up:             ## everything in Docker (db + site + admin), detached
	docker compose --profile app up -d --build

down:           ## stop everything (data kept)
	docker compose --profile app down

logs:           ## follow app logs
	docker compose logs -f app

build:          ## rebuild the app image and recreate the container (fresh Next build)
	docker compose --profile app build
	docker compose --profile app up -d --force-recreate app

reset:          ## DANGER: stop and delete the database + media volumes
	docker compose --profile app down -v

seed:           ## load the neutral demo content into the running container's DB
	docker compose exec app pnpm seed:reset
	docker compose exec app docker/revalidate.sh

migrate:        ## apply DB migrations manually
	docker compose exec app pnpm migrate
