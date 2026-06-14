# 第 4 天：Axios 请求层

## 1. 新增 `.env`

```env
VITE_API_BASE_URL=http://localhost:3000
```

## 2. 新增 `src/services/request.js`

```js
import axios from 'axios'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
})

request.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message || error.message || '请求失败，请稍后重试'

    return Promise.reject(new Error(message))
  },
)

export default request
```

## 3. 新增 `src/services/modules/home.js`

```js
import request from '../request'

export function getBanners() {
  return request.get('/banner')
}

export function getPersonalizedPlaylists(limit = 12) {
  return request.get('/personalized', {
    params: { limit },
  })
}

export function getNewSongs(limit = 10) {
  return request.get('/personalized/newsong', {
    params: { limit },
  })
}
```

## 4. 新增 `src/services/modules/search.js`

```js
import request from '../request'

export function searchMusic({ keywords, type = 1, limit = 30, offset = 0 }) {
  return request.get('/search', {
    params: {
      keywords,
      type,
      limit,
      offset,
    },
  })
}
```

## 5. 新增 `src/services/modules/playlist.js`

```js
import request from '../request'

export function getPlaylistDetail(id) {
  return request.get('/playlist/detail', {
    params: { id },
  })
}
```

## 6. 新增 `src/services/modules/ranking.js`

```js
import request from '../request'

export function getToplist() {
  return request.get('/toplist')
}
```

## 7. 新增 `src/services/modules/song.js`

```js
import request from '../request'

export function getSongUrl(id) {
  return request.get('/song/url', {
    params: { id },
  })
}

export function getSongDetail(ids) {
  return request.get('/song/detail', {
    params: { ids },
  })
}
```

## 8. Git 指令

```bash
git checkout -b feat/request-layer
git add .
git commit -m "feat: add api request layer"
git push -u origin feat/request-layer
```

高阶知识：请求层统一封装后，页面只关心业务函数，例如 `getPlaylistDetail(id)`，不关心 baseURL、超时、错误结构。

