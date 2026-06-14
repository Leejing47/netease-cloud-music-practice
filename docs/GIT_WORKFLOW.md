# Git 工作流建议

## 分支命名

```text
feat/search
feat/player-bar
fix/player-progress
chore/project-config
perf/lazy-routes
docs/readme
```

## 每天推荐流程

```bash
git checkout main
git pull
git checkout -b feat/当天功能名
```

开发完成后：

```bash
git status
git add .
git commit -m "feat: add 当天功能"
git push -u origin feat/当天功能名
```

然后在 GitHub 上创建 Pull Request，检查无误后合并到 `main`。

## 常用提交类型

- `feat`：新增功能
- `fix`：修复问题
- `docs`：文档
- `style`：样式调整，不影响逻辑
- `refactor`：重构
- `perf`：性能优化
- `test`：测试
- `chore`：配置、依赖、工程化

## 远程仓库首次推送

```bash
git branch -M main
git remote add origin git@github.com:你的用户名/netease-cloud-music-practice.git
git push -u origin main
```

