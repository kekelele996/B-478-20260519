import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../api'

export const useAccountStore = defineStore('account', () => {
  const accounts = ref([])
  const loading = ref(false)

  async function fetchAccounts() {
    loading.value = true
    try {
      const response = await api.get('/accounts')
      accounts.value = response.data.data
      return accounts.value
    } finally {
      loading.value = false
    }
  }

  async function createAccount(data) {
    const response = await api.post('/accounts', data)
    await fetchAccounts()
    return response.data.data
  }

  async function updateAccount(id, data) {
    const response = await api.put(`/accounts/${id}`, data)
    await fetchAccounts()
    return response.data.data
  }

  async function deleteAccount(id) {
    try {
      await api.delete(`/accounts/${id}`)
      await fetchAccounts()
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || '删除账户失败'
      return { success: false, message }
    }
  }

  return {
    accounts,
    loading,
    fetchAccounts,
    createAccount,
    updateAccount,
    deleteAccount
  }
})
