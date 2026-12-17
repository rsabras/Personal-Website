#!/bin/bash

set -e
cd "$HOME/Personal-Website"

git pull --ff-only
npm ci
npx vite build

sudo rsync -av --delete \
    dist/ /var/www/yourdomain.com/dist/