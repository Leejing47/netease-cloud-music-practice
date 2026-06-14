import request from "../request"

export function getSongUrl(id) {
  return request.get('/song/url', {
    params: { id }
  })
}

export function getSongDetail(ids) {
  return request.get('/song/detail', {
    params: { ids }
  })
}