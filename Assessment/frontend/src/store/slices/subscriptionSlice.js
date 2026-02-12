import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import subscriptionService from '../../services/subscriptionService'

// Async thunks
export const fetchPlans = createAsyncThunk(
  'subscription/fetchPlans',
  async (_, { rejectWithValue }) => {
    try {
      const response = await subscriptionService.getPlans()
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch plans')
    }
  }
)

export const subscribeToPlan = createAsyncThunk(
  'subscription/subscribe',
  async (planId, { rejectWithValue }) => {
    try {
      const response = await subscriptionService.subscribe(planId)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to subscribe')
    }
  }
)

export const fetchMySubscription = createAsyncThunk(
  'subscription/fetchMySubscription',
  async (_, { rejectWithValue }) => {
    try {
      const response = await subscriptionService.getMySubscription()
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch subscription')
    }
  }
)

export const fetchAllSubscriptions = createAsyncThunk(
  'subscription/fetchAllSubscriptions',
  async (_, { rejectWithValue }) => {
    try {
      const response = await subscriptionService.getAllSubscriptions()
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch subscriptions')
    }
  }
)

export const cancelSubscription = createAsyncThunk(
  'subscription/cancel',
  async (subscriptionId, { rejectWithValue }) => {
    try {
      const response = await subscriptionService.cancelSubscription(subscriptionId)
      return { subscriptionId, message: response.message }
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to cancel subscription')
    }
  }
)

export const createPlan = createAsyncThunk(
  'subscription/createPlan',
  async (planData, { rejectWithValue }) => {
    try {
      const response = await subscriptionService.createPlan(planData)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to create plan')
    }
  }
)

export const updatePlan = createAsyncThunk(
  'subscription/updatePlan',
  async ({ id, planData }, { rejectWithValue }) => {
    try {
      const response = await subscriptionService.updatePlan(id, planData)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to update plan')
    }
  }
)

export const deletePlan = createAsyncThunk(
  'subscription/deletePlan',
  async (planId, { rejectWithValue }) => {
    try {
      await subscriptionService.deletePlan(planId)
      return planId
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to delete plan')
    }
  }
)

const initialState = {
  plans: [],
  mySubscription: null,
  allSubscriptions: [],
  isLoading: false,
  error: null
}

const subscriptionSlice = createSlice({
  name: 'subscription',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch plans
      .addCase(fetchPlans.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchPlans.fulfilled, (state, action) => {
        state.isLoading = false
        state.plans = action.payload
      })
      .addCase(fetchPlans.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      // Subscribe to plan
      .addCase(subscribeToPlan.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(subscribeToPlan.fulfilled, (state, action) => {
        state.isLoading = false
        state.mySubscription = action.payload.subscription
      })
      .addCase(subscribeToPlan.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      // Fetch my subscription
      .addCase(fetchMySubscription.fulfilled, (state, action) => {
        state.mySubscription = action.payload.subscription
      })
      .addCase(fetchMySubscription.rejected, (state, action) => {
        state.error = action.payload
      })
      // Fetch all subscriptions
      .addCase(fetchAllSubscriptions.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchAllSubscriptions.fulfilled, (state, action) => {
        state.isLoading = false
        state.allSubscriptions = action.payload
      })
      .addCase(fetchAllSubscriptions.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      // Cancel subscription
      .addCase(cancelSubscription.fulfilled, (state, action) => {
        if (state.mySubscription && state.mySubscription.id === action.payload.subscriptionId) {
          state.mySubscription.status = 'cancelled'
        }
        const subscription = state.allSubscriptions.find(sub => sub.id === action.payload.subscriptionId)
        if (subscription) {
          subscription.status = 'cancelled'
        }
      })
      .addCase(cancelSubscription.rejected, (state, action) => {
        state.error = action.payload
      })
      // Create plan
      .addCase(createPlan.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(createPlan.fulfilled, (state, action) => {
        state.isLoading = false
        state.plans.push(action.payload)
      })
      .addCase(createPlan.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      // Update plan
      .addCase(updatePlan.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(updatePlan.fulfilled, (state, action) => {
        state.isLoading = false
        const index = state.plans.findIndex(plan => plan.id === action.payload.id)
        if (index !== -1) {
          state.plans[index] = action.payload
        }
      })
      .addCase(updatePlan.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      // Delete plan
      .addCase(deletePlan.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(deletePlan.fulfilled, (state, action) => {
        state.isLoading = false
        state.plans = state.plans.filter(plan => plan.id !== action.payload)
      })
      .addCase(deletePlan.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
  }
})

export const { clearError } = subscriptionSlice.actions
export default subscriptionSlice.reducer
