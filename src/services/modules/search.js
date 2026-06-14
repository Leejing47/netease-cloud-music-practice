import request from "../request"

export function searchMusic({ keywords, type = 1, limit = 30, offset = 0 }) {
  return request.get('/search', {
    params: {
      keywords,
      type,
      limit,
      offset
    }
  })
}