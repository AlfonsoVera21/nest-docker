FROM node:20-alpine

# Instala dependencias necesarias
RUN apk add --no-cache bash

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .

# Expone el puerto
EXPOSE 3000

# CMD ["npx", "nodemon", "--watch", "src", "--exec", "npx ts-node src/main.ts"]
CMD ["npx", "nodemon", "--watch", "src", "--exec", "npx ts-node -r tsconfig-paths/register src/main.ts"]


