# 第 17 天：构建和部署

## 1. 新增 `vite.config.js`

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
  },
})
```

如果你部署到 GitHub Pages，并且仓库名不是根路径，要改成：

```js
export default defineConfig({
  base: '/netease-cloud-music-practice/',
  plugins: [react()],
})
```

## 2. 新增 `.github/workflows/deploy.yml`

```yml
name: Deploy

on:
  push:
    branches:
      - main

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install
        run: npm ci

      - name: Build
        run: npm run build
```

## 3. 修改 `README.md`

追加以下内容：

````md
## 本地运行

```bash
npm install
npm run dev
```

## 生产构建

```bash
npm run build
npm run preview
```

## 环境变量

复制 `.env.example` 为 `.env`，然后填写接口地址：

```env
VITE_API_BASE_URL=http://localhost:3000
```
````

## 4. Git 指令

```bash
git checkout -b chore/deploy
npm run lint
npm run build
git add .
git commit -m "chore: add build and deploy config"
git push -u origin chore/deploy
```

高阶知识：CI 是自动化检查，CD 是自动化部署。先让 GitHub Actions 能自动构建，是进入真实工程流程的重要一步。

