# Estágio 1: Dependências e Build
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .

# Importante: Variáveis de ambiente que precisam ser "impresas" no build (Client-Side)
# Se preferir, pode criar um .env.production antes do build
#PARA RODAR NA VPS DESCOMENTAR A LINHA ABAIXO E COMENTAR O LOCALHOST
#ENV NEXT_PUBLIC_NEOSYS_URL=http://77.37.40.162:8501
ENV NEXT_PUBLIC_NEOSYS_URL=http://localhost:8501

RUN npm run build

# Estágio 2: Runner (Produção)
FROM node:18-alpine AS runner
WORKDIR /app

ENV NODE_ENV production
ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# Cria usuário não-root por segurança
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copia apenas os arquivos necessários do build
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]