import axios from 'axios'

const API_URL = '/api'

const getAuthHeaders = () => {
  const token = localStorage.getItem('accessToken')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const subscriptionService = {
  getPlans: async () => {
    const response = await axios.get(`${API_URL}/plans`)
    return response.data
  },

  subscribe: async (planId) => {
    const response = await axios.post(
      `${API_URL}/subscribe/${planId}`, 
      {}, 
      { headers: getAuthHeaders() }
    )
    return response.data
  },

  getMySubscription: async () => {
    const response = await axios.get(
      `${API_URL}/my-subscription`, 
      { headers: getAuthHeaders() }
    )
    return response.data
  },

  getAllSubscriptions: async () => {
    const response = await axios.get(
      `${API_URL}/admin/subscriptions`, 
      { headers: getAuthHeaders() }
    )
    return response.data
  },

  cancelSubscription: async (subscriptionId) => {
    const response = await axios.post(
      `${API_URL}/cancel/${subscriptionId}`, 
      {}, 
      { headers: getAuthHeaders() }
    )
    return response.data
  },

  // Plan management (admin only)
  createPlan: async (planData) => {
    const response = await axios.post(
      `${API_URL}/admin/plans`, 
      planData, 
      { headers: getAuthHeaders() }
    )
    return response.data
  },

  updatePlan: async (id, planData) => {
    const response = await axios.put(
      `${API_URL}/admin/plans/${id}`, 
      planData, 
      { headers: getAuthHeaders() }
    )
    return response.data
  },

  deletePlan: async (planId) => {
    const response = await axios.delete(
      `${API_URL}/admin/plans/${planId}`, 
      { headers: getAuthHeaders() }
    )
    return response.data
  }
}

export default subscriptionService
