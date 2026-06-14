# 项目结构说明

```text
src/
  assets/              静态资源，例如图片、字体、图标
  components/          可复用组件
    common/            通用 UI 组件
    player/            播放器相关组件
    music/             歌曲、歌单、歌手相关组件
  hooks/               自定义 Hooks
  layouts/             页面公共布局
  pages/               路由页面
    Home/
    Search/
    PlaylistDetail/
    Ranking/
    User/
    NotFound/
  router/              路由配置
  services/            接口请求
    modules/           按业务拆分接口
  store/               Redux Toolkit 状态管理
    modules/
  styles/              全局样式、变量、重置样式
  utils/               工具函数
```

## 推荐模块边界

- `pages`：负责页面级数据组织和业务流程。
- `components`：负责展示和小交互，尽量不要直接请求接口。
- `services`：负责和后端通信。
- `store`：负责跨页面共享状态，例如播放器、用户信息。
- `hooks`：封装可复用的状态逻辑，例如防抖、音频事件、滚动加载。
- `utils`：纯函数工具，例如时间格式化、数字格式化。

## 可加入的高阶代码知识

- 路由懒加载：减少首屏资源。
- 请求取消：搜索时取消过期请求，避免旧结果覆盖新结果。
- 状态派生：能计算出来的数据不重复存储。
- 自定义 Hooks：把复杂交互从组件中抽出来。
- 错误边界：防止局部组件错误导致整站白屏。
- 本地缓存策略：搜索历史、播放历史、用户偏好可存入 localStorage。

