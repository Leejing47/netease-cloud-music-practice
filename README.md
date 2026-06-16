# 仿网易云音乐前端练习项目

这是一个面向前端学习的 React 项目骨架，用来练习组件拆分、路由、状态管理、接口请求、播放器交互、Git 工作流和部署。

当前只搭建骨架，不包含业务代码。你可以按照 `docs/DAILY_PLAN.md` 从第 1 天开始逐步实现。

如果你需要每天具体要写哪些文件和代码，请看 `docs/daily-code/README.md`。

## 技术栈建议

- React 18
- Vite
- React Router
- Redux Toolkit
- Axios
- CSS Modules 或普通 CSS
- Git + GitHub

## 目标功能

- 首页推荐、歌单、排行榜、歌手入口
- 搜索歌曲、歌手、专辑、歌单
- 歌单详情页
- 歌曲播放、暂停、上一首、下一首、进度条、音量
- 播放列表和历史记录
- 登录态模拟或真实接口登录
- 响应式布局
- 错误、加载、空状态处理

## 开发前准备

```bash
npm install
git init
git add .
git commit -m "chore: init project skeleton"
```

如果你已经在 GitHub 创建了远程仓库：

```bash
git branch -M main
git remote add origin git@github.com:你的用户名/你的仓库名.git
git push -u origin main
```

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