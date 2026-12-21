# ---------- 构建阶段 ----------
FROM node:22-alpine AS build

WORKDIR /app

# 用 corepack 启用 pnpm（lockfileVersion 9.0，对应 pnpm 9/10）
ENV CI=true
RUN corepack enable && corepack prepare pnpm@10 --activate

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

# ---------- 运行阶段 ----------
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80 5173

CMD ["nginx", "-g", "daemon off;"]
