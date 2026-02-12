import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchMySubscription, cancelSubscription } from '../store/slices/subscriptionSlice'
import { Link } from 'react-router-dom'
import { Check, X, Calendar, CreditCard, AlertCircle } from 'lucide-react'
import ConfirmModal from '../components/ConfirmModal'

const Dashboard = () => {
  const dispatch = useDispatch()
  const { mySubscription, isLoading } = useSelector((state) => state.subscription)
  const { user } = useSelector((state) => state.auth)
  const [showCancelModal, setShowCancelModal] = useState(false)

  useEffect(() => {
    dispatch(fetchMySubscription())
  }, [dispatch])

  const handleCancelSubscription = () => {
    dispatch(cancelSubscription(mySubscription.id)).then(() => {
      setShowCancelModal(false)
    })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'expired':
        return 'bg-red-100 text-red-800'
      case 'cancelled':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <Check className="w-4 h-4" />
      case 'expired':
        return <X className="w-4 h-4" />
      case 'cancelled':
        return <X className="w-4 h-4" />
      default:
        return <AlertCircle className="w-4 h-4" />
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600">
          Manage your subscription and account settings from here.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Subscription Status */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Subscription Status
              </h2>
              {mySubscription?.status === 'active' && (
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(mySubscription.status)}`}>
                  {getStatusIcon(mySubscription.status)}
                  <span className="ml-1 capitalize">{mySubscription.status}</span>
                </span>
              )}
            </div>

            {mySubscription ? (
              <div>
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    {mySubscription.plan_name} Plan
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-500">Monthly Price</p>
                        <p className="text-lg font-semibold text-gray-900">
                          ${mySubscription.plan_price}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Duration</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {mySubscription.plan_duration} days
                        </p>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <p className="text-sm text-gray-500 mb-2">Plan Features</p>
                      <ul className="space-y-2">
                        {mySubscription.plan_features?.map((feature, index) => (
                          <li key={index} className="flex items-center text-gray-700">
                            <Check className="w-4 h-4 text-green-500 mr-2" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-5 h-5 mr-2" />
                    <div>
                      <p className="text-sm">Start Date</p>
                      <p className="font-medium">
                        {new Date(mySubscription.start_date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-5 h-5 mr-2" />
                    <div>
                      <p className="text-sm">End Date</p>
                      <p className="font-medium">
                        {new Date(mySubscription.end_date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>

                {mySubscription.status === 'active' && (
                  <div className="mt-6 pt-6 border-t">
                    <Link
                      to="/plans"
                      className="btn btn-secondary mr-4"
                    >
                      Change Plan
                    </Link>
                    <button 
                      onClick={() => setShowCancelModal(true)}
                      className="btn btn-danger"
                      disabled={isLoading}
                    >
                      Cancel Subscription
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <CreditCard className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No Active Subscription
                </h3>
                <p className="text-gray-600 mb-6">
                  You don't have an active subscription. Choose a plan to get started!
                </p>
                <Link to="/plans" className="btn btn-primary">
                  View Plans
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Account Info */}
        <div>
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Account Information
            </h2>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-medium text-gray-900">{user?.name}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium text-gray-900">{user?.email}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500">Role</p>
                <p className="font-medium text-gray-900 capitalize">{user?.role}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500">Member Since</p>
                <p className="font-medium text-gray-900">
                  {new Date(user?.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cancel Subscription Confirmation Modal */}
      <ConfirmModal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        onConfirm={handleCancelSubscription}
        title="Cancel Subscription"
        message="Are you sure you want to cancel your subscription? You will lose access to all plan features and will need to subscribe again to regain access."
        confirmText="Cancel Subscription"
        cancelText="Keep Subscription"
        isLoading={isLoading}
      />
    </div>
  )
}

export default Dashboard
