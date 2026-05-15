# Image Node
FROM node:22

# Dossier de travail
WORKDIR /app

# Copier package.json
COPY backend/package*.json ./

# Installer dépendances
RUN npm install

# Copier le reste du code
COPY backend .

# Build app
RUN npm run build

# Exposer port
EXPOSE 3000

# Lancer app
CMD ["node", "dist/main.js"]