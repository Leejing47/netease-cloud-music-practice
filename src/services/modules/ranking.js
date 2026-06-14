import request from "../request"

export function getToplist() {
  return request.get('/toplist')
}