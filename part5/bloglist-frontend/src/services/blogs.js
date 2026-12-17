import axios from 'axios'
const baseUrl = '/api/blogs'

let token = null

const setToken = newToken => {
  token = `Bearer ${newToken}`
}

const getAll = () => {
  const request = axios.get(baseUrl)
  return request.then(response => response.data)
}

const create = (newObject) => {
  const config = {
    headers: {
      Authorization: token
    }
  }
  const request = axios.post(baseUrl, newObject, config)
  return request.then(response => response.data)
}

const update = (newObject, blogId) => {
  const config = {
    headers: {
      Authorization: token
    }
  }
  const route = `${baseUrl}/${blogId}`
  const request = axios.put(route, newObject, config)
  return request.then(response => response.data)
}

const remove = (blogId) => {
  const config = {
    headers: {
      Authorization: token
    }
  }
  const route = `${baseUrl}/${blogId}`
  const request = axios.delete(route, config)
  return request.then(response => response.data)
}

export default { getAll, create, update, remove, setToken }
