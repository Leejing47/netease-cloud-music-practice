# 第 14 天：响应式适配

## 1. 修改 `src/layouts/MainLayout.css`

追加：

```css
@media (max-width: 900px) {
  .main-layout {
    grid-template-columns: 72px minmax(0, 1fr);
  }

  .brand span,
  .nav-link span {
    display: none;
  }

  .brand,
  .nav-link {
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .main-layout {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
  }

  .brand {
    margin-bottom: 0;
  }

  .nav-list {
    display: flex;
    overflow-x: auto;
  }

  .main-panel {
    grid-template-rows: 56px minmax(0, 1fr) auto;
  }

  .page-shell {
    padding: 18px;
  }
}
```

## 2. 修改 `src/components/music/SongTable.css`

追加：

```css
@media (max-width: 760px) {
  .song-table__row {
    grid-template-columns: 34px 32px minmax(0, 1fr);
  }

  .song-table__row span:nth-last-child(-n + 2) {
    display: none;
  }
}
```

## 3. 修改 `src/components/player/PlayerBar.css`

追加：

```css
@media (max-width: 760px) {
  .player-bar {
    grid-template-columns: 1fr;
    gap: 10px;
    padding: 10px 0;
  }

  .player-progress {
    grid-template-columns: 38px minmax(120px, 1fr) 38px;
    width: 100%;
  }

  .player-volume {
    display: none;
  }
}
```

## 4. 修改 `src/pages/PlaylistDetail/PlaylistDetail.css`

追加：

```css
@media (max-width: 760px) {
  .playlist-hero {
    grid-template-columns: 1fr;
  }

  .playlist-hero img {
    width: min(220px, 100%);
  }
}
```

## 5. Git 指令

```bash
git checkout -b feat/responsive-layout
git add .
git commit -m "feat: add responsive layout"
git push -u origin feat/responsive-layout
```

高阶知识：响应式不是单纯加媒体查询，优先写天然自适应布局，再用媒体查询处理结构变化。

