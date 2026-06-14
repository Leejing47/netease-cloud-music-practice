# 第 7 天：歌单详情

## 1. 新增 `src/components/music/SongTable.jsx`

```jsx
import { Play } from 'lucide-react'
import './SongTable.css'

function SongTable({ songs, onPlay }) {
  return (
    <div className="song-table">
      {songs.map((song, index) => (
        <div className="song-table__row" key={song.id}>
          <span className="song-table__index">{String(index + 1).padStart(2, '0')}</span>
          <button type="button" className="song-table__play" onClick={() => onPlay(song)}>
            <Play size={16} fill="currentColor" />
          </button>
          <strong>{song.name}</strong>
          <span>{song.ar?.map((artist) => artist.name).join(' / ')}</span>
          <span>{song.al?.name}</span>
        </div>
      ))}
    </div>
  )
}

export default SongTable
```

## 2. 新增 `src/components/music/SongTable.css`

```css
.song-table {
  display: grid;
  gap: 6px;
}

.song-table__row {
  display: grid;
  grid-template-columns: 42px 36px 1.6fr 1fr 1fr;
  gap: 12px;
  align-items: center;
  min-height: 48px;
  padding: 0 14px;
  border-radius: var(--radius-md);
  background: #ffffff;
}

.song-table__index {
  color: var(--color-muted);
}

.song-table__play {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 50%;
  background: #f3f4f6;
  color: var(--color-primary);
}
```

## 3. 替换 `src/pages/PlaylistDetail/PlaylistDetail.jsx`

```jsx
import { useParams } from 'react-router-dom'
import { Play } from 'lucide-react'
import SongTable from '../../components/music/SongTable.jsx'
import StateView from '../../components/common/StateView.jsx'
import { getPlaylistDetail } from '../../services/modules/playlist.js'
import { useAsync } from '../../hooks/useAsync.js'
import { formatCount } from '../../utils/format.js'
import './PlaylistDetail.css'

function PlaylistDetail() {
  const { id } = useParams()
  const { data, loading, error, retry } = useAsync(() => getPlaylistDetail(id), [id])
  const playlist = data?.playlist
  const songs = playlist?.tracks || []

  function handlePlay(song) {
    console.log('第 8 天会接入播放器状态', song)
  }

  return (
    <StateView loading={loading} error={error} empty={!playlist} onRetry={retry}>
      {playlist ? (
        <section className="playlist-detail">
          <div className="playlist-hero">
            <img src={playlist.coverImgUrl} alt={playlist.name} />
            <div>
              <h1>{playlist.name}</h1>
              <p className="muted">{playlist.description || '暂无简介'}</p>
              <p className="muted">{formatCount(playlist.playCount)} 次播放</p>
              <button className="button" type="button" onClick={() => handlePlay(songs[0])}>
                <Play size={16} fill="currentColor" />
                播放全部
              </button>
            </div>
          </div>

          <SongTable songs={songs} onPlay={handlePlay} />
        </section>
      ) : null}
    </StateView>
  )
}

export default PlaylistDetail
```

## 4. 新增 `src/pages/PlaylistDetail/PlaylistDetail.css`

```css
.playlist-detail {
  display: grid;
  gap: 28px;
}

.playlist-hero {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 24px;
  align-items: start;
}

.playlist-hero img {
  width: 220px;
  aspect-ratio: 1;
  border-radius: var(--radius-md);
  object-fit: cover;
}

.playlist-hero h1 {
  margin: 0 0 12px;
  font-size: 30px;
}

.playlist-hero p {
  max-width: 760px;
  line-height: 1.7;
}
```

## 5. Git 指令

```bash
git checkout -b feat/playlist-detail
git add .
git commit -m "feat: add playlist detail page"
git push -u origin feat/playlist-detail
```

高阶知识：详情页用 URL 参数驱动状态，刷新页面也能根据 `/playlist/:id` 重新拉取数据。

