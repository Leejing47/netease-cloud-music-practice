import { useEffect, useState } from "react"
import { useLocalStorage } from "../../hooks/useLocalStorage"
import { useDebounce } from "../../hooks/useDebounce"
import { SearchMusic } from '../../services/modules/search.js'
import './Search.css'
import { Search as SearchIcon } from "lucide-react"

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
        setHistory(prev => [debouncedKeyword, ...prev.filter(item => item !== debouncedKeyword)].slice(0, 8))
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
          onChange={event => setKeyword(event.target.value)}
        />
      </label>

      {history.length ? (
        <div className="search-history">
          {history.map(item => (
            <button key={item} type="button" onClick={() => setKeyword(item)}>
              {item}
            </button>
          ))}
        </div>
      ) : null}
      <div className="song-list">
        {loading ? <p className="muted">搜索中...</p> : null}
        {songs.map(song => (
          <div className="song-row" key={song.id}>
            <strong>{song.name}</strong>
            <span>{song.artists?.map(artist => artist.name).join(' / ')}</span>
            <span>{span.album?.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Search