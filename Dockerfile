FROM node:20-slim
WORKDIR /app
COPY package*.json ./
RUN if [ -f package.json ]; then npm install --omit=dev; fi
COPY . .
ENV NODE_ENV=production
ENV PORT=3456
EXPOSE 3456
CMD ["node", "ENGINE/server.js"]