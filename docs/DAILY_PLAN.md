# 每日开发计划

建议周期：18 天。每天都新建一个功能分支，完成后合并到 `main`，这样你可以练习真实项目中的 Git 工作流。

## 第 1 天：初始化项目和 GitHub 仓库

目标：让项目能安装依赖、启动空页面，并推送到远程仓库。

要做的事：
- 执行 `npm install`
- 补充 `index.html`、`src/main.jsx`、`src/App.jsx`
- 在 `src/styles` 中加入全局样式重置
- 初始化 Git 仓库并完成第一次提交
- 在 GitHub 创建远程仓库并推送

建议 Git 指令：

```bash
git init
git checkout -b chore/init-project
npm install
git add .
git commit -m "chore: init react project"
git branch -M main
git remote add origin git@github.com:你的用户名/netease-cloud-music-practice.git
git push -u origin main
```

高阶知识：语义化提交。`chore` 表示工程配置，`feat` 表示功能，`fix` 表示修复，`refactor` 表示重构。

## 第 2 天：页面布局和路由

目标：搭出类似网易云音乐的整体框架。

要写的代码：
- `src/layouts/MainLayout`：顶部栏、侧边导航、内容区、底部播放器占位
- `src/router`：配置首页、搜索页、歌单详情页、排行榜页、个人页
- `src/pages`：创建各页面的基础结构

建议 Git 指令：

```bash
git checkout -b feat/layout-router
git add .
git commit -m "feat: add main layout and routes"
git push -u origin feat/layout-router
```

高阶知识：布局路由。公共布局不要在每个页面重复写，使用嵌套路由复用页面壳子。

## 第 3 天：设计基础样式系统

目标：定义颜色、间距、字体、滚动条、按钮、卡片等基础样式。

要写的代码：
- `src/styles/variables.css`
- `src/styles/reset.css`
- `src/styles/global.css`
- 通用按钮、标签、封面图组件样式

建议 Git 指令：

```bash
git checkout -b feat/style-system
git add .
git commit -m "feat: add base style system"
git push -u origin feat/style-system
```

高阶知识：CSS 变量。用 `--color-primary`、`--space-4` 统一管理主题，后期换肤会更轻松。

## 第 4 天：封装请求层

目标：用 Axios 封装 API 请求，统一处理 baseURL、超时、错误。

要写的代码：
- `src/services/request.js`
- `src/services/modules/home.js`
- `src/services/modules/search.js`
- `.env` 中配置接口地址

建议 Git 指令：

```bash
git checkout -b feat/request-layer
git add .
git commit -m "feat: add api request layer"
git push -u origin feat/request-layer
```

高阶知识：请求拦截器。可以统一加 token、统一处理错误弹窗，避免每个接口重复写。

## 第 5 天：首页推荐模块

目标：实现首页推荐歌单、热门榜单、新歌区域。

要写的代码：
- 首页数据请求
- 歌单卡片组件
- 加载中、错误、空数据状态
- 点击歌单进入详情页

建议 Git 指令：

```bash
git checkout -b feat/home-recommend
git add .
git commit -m "feat: add home recommendation sections"
git push -u origin feat/home-recommend
```

高阶知识：容器组件和展示组件。页面负责请求数据，卡片组件只负责展示，有利于复用和测试。

## 第 6 天：搜索页

目标：实现搜索输入、搜索结果列表、搜索历史。

要写的代码：
- 搜索输入框防抖
- 歌曲、歌手、歌单结果切换
- 本地保存搜索历史

建议 Git 指令：

```bash
git checkout -b feat/search
git add .
git commit -m "feat: add search page"
git push -u origin feat/search
```

高阶知识：防抖。用户连续输入时不要每个字符都请求接口，等停止输入一小段时间再请求。

## 第 7 天：歌单详情页

目标：展示歌单信息和歌曲列表。

要写的代码：
- 根据路由参数请求歌单详情
- 歌曲表格组件
- 播放全部按钮
- 收藏按钮的 UI 状态

建议 Git 指令：

```bash
git checkout -b feat/playlist-detail
git add .
git commit -m "feat: add playlist detail page"
git push -u origin feat/playlist-detail
```

高阶知识：路由参数。用 `useParams` 获取 `playlistId`，页面刷新后仍能根据 URL 还原状态。

## 第 8 天：Redux 播放器状态

目标：建立全局播放器状态。

要写的代码：
- `src/store/index.js`
- `src/store/modules/playerSlice.js`
- 保存当前歌曲、播放列表、播放状态、播放模式
- 页面点击歌曲后更新播放器状态

建议 Git 指令：

```bash
git checkout -b feat/player-store
git add .
git commit -m "feat: add player global state"
git push -u origin feat/player-store
```

高阶知识：单一数据源。播放器状态被多个页面共享，适合放在全局 store，而不是分散在组件 state 中。

## 第 9 天：底部播放器

目标：实现播放、暂停、上一首、下一首、封面、歌曲信息。

要写的代码：
- `src/components/player/PlayerBar`
- 使用 HTMLAudioElement 播放音频
- 同步播放状态和音频事件

建议 Git 指令：

```bash
git checkout -b feat/player-bar
git add .
git commit -m "feat: add bottom player bar"
git push -u origin feat/player-bar
```

高阶知识：副作用管理。音频播放属于浏览器副作用，需要用 `useEffect` 绑定和清理事件。

## 第 10 天：播放进度和音量

目标：实现进度条、拖拽跳转、音量调节。

要写的代码：
- 当前时间和总时长格式化
- 进度条拖拽
- 音量滑块
- 静音切换

建议 Git 指令：

```bash
git checkout -b feat/player-controls
git add .
git commit -m "feat: add player progress and volume controls"
git push -u origin feat/player-controls
```

高阶知识：受控与非受控。进度条展示可以受 React 状态控制，但音频真实播放位置来自 audio 元素。

## 第 11 天：播放列表和播放模式

目标：实现顺序播放、单曲循环、随机播放和播放队列。

要写的代码：
- 播放队列抽屉
- 删除队列歌曲
- 切换播放模式
- 歌曲结束后自动播放下一首

建议 Git 指令：

```bash
git checkout -b feat/play-queue
git add .
git commit -m "feat: add play queue and play modes"
git push -u origin feat/play-queue
```

高阶知识：状态派生。当前歌曲索引可以由当前歌曲 ID 和播放列表计算得到，不一定要额外存一份。

## 第 12 天：排行榜页

目标：实现官方榜、飙升榜、新歌榜等排行榜页面。

要写的代码：
- 排行榜接口请求
- 榜单列表
- 榜单详情跳转
- 骨架屏加载状态

建议 Git 指令：

```bash
git checkout -b feat/ranking
git add .
git commit -m "feat: add ranking page"
git push -u origin feat/ranking
```

高阶知识：骨架屏。比单纯 loading 文案更接近真实产品体验。

## 第 13 天：登录和用户页

目标：实现登录态模拟或真实接口登录，并展示用户信息。

要写的代码：
- 登录弹窗
- 用户信息 store
- 本地持久化 token 或模拟登录状态
- 个人页展示收藏歌单

建议 Git 指令：

```bash
git checkout -b feat/auth-user
git add .
git commit -m "feat: add auth and user page"
git push -u origin feat/auth-user
```

高阶知识：鉴权边界。登录态相关逻辑应该集中封装，避免每个页面直接读写 token。

## 第 14 天：响应式适配

目标：让页面在桌面端和平板宽度下都能正常使用。

要写的代码：
- 侧边栏折叠
- 卡片网格自适应
- 播放器布局压缩
- 搜索结果移动端优化

建议 Git 指令：

```bash
git checkout -b feat/responsive-layout
git add .
git commit -m "feat: add responsive layout"
git push -u origin feat/responsive-layout
```

高阶知识：流式布局。优先使用 `grid-template-columns: repeat(auto-fit, minmax(...))`，减少硬编码断点。

## 第 15 天：性能优化

目标：减少首屏体积和不必要渲染。

要写的代码：
- 路由懒加载
- 图片懒加载
- 搜索结果 memo 优化
- 长列表基础优化

建议 Git 指令：

```bash
git checkout -b perf/basic-optimization
git add .
git commit -m "perf: optimize initial rendering"
git push -u origin perf/basic-optimization
```

高阶知识：代码分割。页面级组件可以用 `React.lazy` 延迟加载，降低首页初始包体积。

## 第 16 天：错误处理和用户体验

目标：补齐异常状态，让项目更像真实产品。

要写的代码：
- 全局错误提示
- 404 页面
- 接口失败重试按钮
- 空状态组件
- 播放失败提示

建议 Git 指令：

```bash
git checkout -b feat/error-states
git add .
git commit -m "feat: add error and empty states"
git push -u origin feat/error-states
```

高阶知识：错误边界。React Error Boundary 可以兜住组件渲染错误，避免整个应用白屏。

## 第 17 天：测试、构建和部署

目标：完成生产构建，并部署到 GitHub Pages 或 Vercel。

要写的代码：
- 修复 lint 问题
- 运行生产构建
- 添加部署配置
- 写项目使用说明

建议 Git 指令：

```bash
git checkout -b chore/deploy
npm run lint
npm run build
git add .
git commit -m "chore: prepare deployment"
git push -u origin chore/deploy
```

高阶知识：CI/CD。可以用 GitHub Actions 在每次 push 后自动 lint、build、deploy。

## 第 18 天：项目复盘和作品集整理

目标：把项目整理成可以放进简历和作品集的状态。

要做的事：
- 补充 README 截图和功能介绍
- 写技术亮点
- 整理遇到的问题和解决方案
- 打 tag 发布版本

建议 Git 指令：

```bash
git checkout main
git pull
git tag v1.0.0
git push origin v1.0.0
```

高阶知识：版本标签。`tag` 可以标记阶段性成果，方便以后回看某个稳定版本。

