#!/usr/bin/env bash
# Build script run by Render on every deploy (see ../render.yaml).
set -o errexit

pip install --upgrade pip
pip install -r requirements.txt

python manage.py collectstatic --no-input
python manage.py migrate --no-input
