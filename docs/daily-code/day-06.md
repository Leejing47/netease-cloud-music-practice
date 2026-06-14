# 第 6 天：搜索页

## 1. 新增 `src/hooks/useDebounce.js`

```js
import { useEffect, useState } from 'react'

export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => window.clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}
```

## 2. 新增 `src/hooks/useLocalStorage.js`

```js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : initialValue
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
```

## 3. 替换 `src/pages/Search/Search.jsx`

```jsx
import { useEffect, useState } from 'react'
import { Search as SearchIcon } from 'lucide-react'
import { searchMusic } from '../../services/modules/search.js'
import { useDebounce } from '../../hooks/useDebounce.js'
import { useLocalStorage } from '../../hooks/useLocalStorage.js'
import './Search.css'

function Search() {
  const [keyword, setKeyword] = useState('')
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useLocalStorage('search-history', [])
  const debouncedKeyword = useDebounce(keyword.trim(), 500)

  useEffect(() => {
    if (!debouncedKeyword) {
      setSongs([])
      return
    }

    let ignore = false

    async function runSearch() {
      setLoading(true)
      const res = await searchMusic({ keywords: debouncedKeyword, type: 1 })
      if (!ignore) {
        setSongs(res.result?.songs || [])
        setHistory((prev) => [debouncedKeyword, ...prev.filter((item) => item !== debouncedKeyword)].slice(0, 8))
        setLoading(false)
      }
    }

    runSearch()

    return () => {
      ignore = true
    }
  }, [debouncedKeyword, setHistory])

  return (
    <section>
      <h1 className="page-title">搜索</h1>

      <label className="search-box">
        <SearchIcon size={18} />
        <input
          value={keyword}
          placeholder="搜索歌曲、歌手、专辑"
          onChange={(event) => setKeyword(event.target.value)}
        />
      </label>

      {history.length ? (
        <div className="search-history">
          {history.map((item) => (
            <button key={item} type="button" onClick={() => setKeyword(item)}>
              {item}
            </button>
          ))}
        </div>
      ) : null}

      <div className="song-list">
        {loading ? <p className="muted">搜索中...</p> : null}
        {songs.map((song) => (
          <div className="song-row" key={song.id}>
            <strong>{song.name}</strong>
            <span>{song.artists?.map((artist) => artist.name).join(' / ')}</span>
            <span>{song.album?.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Search
```

## 4. 新增 `src/pages/Search/Search.css`

```css
.search-box {
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: 560px;
  height: 44px;
  padding: 0 14px;
  border: 1px solid var(--color-border);
  border-radius: 22px;
  background: #ffffff;
}

.search-box input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
}

.search-history {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 16px 0 24px;
}

.search-history button {
  height: 30px;
  padding: 0 12px;
  border: 1px solid var(--color-border);
  border-radius: 15px;
  background: #ffffff;
}

.song-list {
  display: grid;
  gap: 8px;
}

.song-row {
  display: grid;
  grid-template-columns: 2fr 1.2fr 1.5fr;
  gap: 12px;
  align-items: center;
  padding: 12px 14px;
  border-radius: var(--radius-md);
  background: #ffffff;
}
```

## 5. Git 指令

```bash
git checkout -b feat/search-page
git add .
git commit -m "feat: add search page"
git push -u origin feat/search-page
```

高阶知识：`ignore` 标记可以避免旧请求晚返回后覆盖新搜索结果，这是接口竞态的一种基础处理方式。

