// oxlint-disable no-useless-catch
import { api } from './api'

export async function getProducts(page = 0, limit = 20) {
  try {
    const skip = page * limit
    const res = await api.get(`/products?limit=${limit}&skip=${skip}`)
    return res.data
  } catch (e) {
    throw e
  }
}

export async function getProductById(id: number) {
  try {
    const resp = await api.get(`/products/${id}`)
    return resp.data
  } catch (e) {
    throw e
  }
}
