FROM node:22-alpine

WORKDIR /app

COPY package.json index.mjs glama.json ./

ENV NODE_ENV=production

ENTRYPOINT ["node", "index.mjs"]
