import request from "../request"

export function getPlaylistDetail(id) {
  return request.get('/playlist/detail', {
    params: { id }
  })
}