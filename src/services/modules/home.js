import request from "../request"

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
    params: { limit }
  })
}