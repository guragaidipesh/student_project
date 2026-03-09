#!/usr/bin/env bash
# Build script for Render — runs on every deployment

set -o errexit  # exit on error

pip install -r requirements.txt

python manage.py collectstatic --no-input

python manage.py migrate
