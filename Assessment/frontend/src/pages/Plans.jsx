import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchPlans, subscribeToPlan, clearError, createPlan, updatePlan, deletePlan } from '../store/slices/subscriptionSlice'
import { Check, CreditCard, Plus, Edit, Trash2 } from 'lucide-react'
import Modal from '../components/Modal'
import PlanForm from '../components/PlanForm'
import ConfirmModal from '../components/ConfirmModal'

const Plans = () => {
  const dispatch = useDispatch()
  const { plans, mySubscription, isLoading, error } = useSelector((state) => state.subscription)
  const { user } = useSelector((state) => state.auth)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [editingPlan, setEditingPlan] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [planToDelete, setPlanToDelete] = useState(null)

  useEffect(() => {
    dispatch(fetchPlans())
  }, [dispatch])

  useEffect(() => {
    return () => {
      dispatch(clearError())
    }
  }, [dispatch])

  const handleSubscribe = (planId) => {
    dispatch(subscribeToPlan(planId))
  }

  const isSubscribed = (planId) => {
    return mySubscription?.plan_id === planId && mySubscription?.status === 'active'
  }

  const handleAddPlan = (planData) => {
    dispatch(createPlan(planData)).then(() => {
      setShowAddModal(false)
    })
  }

  const handleEditPlan = (planData) => {
    dispatch(updatePlan({ id: editingPlan.id, planData })).then(() => {
      setShowEditModal(false)
      setEditingPlan(null)
    })
  }

  const handleDeletePlan = (planId) => {
    setPlanToDelete(planId)
    setShowDeleteModal(true)
  }

  const confirmDeletePlan = () => {
    dispatch(deletePlan(planToDelete)).then(() => {
      setShowDeleteModal(false)
      setPlanToDelete(null)
    })
  }

  const openEditModal = (plan) => {
    setEditingPlan(plan)
    setShowEditModal(true)
  }

  const isAdmin = user?.role === 'admin'

  if (isLoading && plans.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Choose Your Perfect Plan
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Select plan that best fits your needs. All plans include our core features with different levels of access and support.
        </p>
      </div>

      {isAdmin && (
        <div className="mb-8 text-center">
          <button
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary inline-flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Plan
          </button>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-8 max-w-4xl mx-auto">
          {error}
        </div>
      )}

      {mySubscription && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-8 max-w-4xl mx-auto">
          <p className="font-medium">
            You are currently subscribed to <strong>{mySubscription.plan_name}</strong> plan.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {plans.map((plan) => {
          const subscribed = isSubscribed(plan.id)
          return (
            <div
              key={plan.id}
              className={`card relative ${
                subscribed ? 'ring-2 ring-green-500' : ''
              }`}
            >
              {subscribed && (
                <div className="absolute top-0 right-0 bg-green-500 text-white px-3 py-1 rounded-bl-lg rounded-tr-lg text-sm font-medium">
                  Current Plan
                </div>
              )}

              {isAdmin && (
                <div className="absolute top-0 left-0 flex gap-1 p-2">
                  <button
                    onClick={() => openEditModal(plan)}
                    className="p-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                    title="Edit plan"
                  >
                    <Edit className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => handleDeletePlan(plan.id)}
                    className="p-1 bg-red-500 text-white rounded hover:bg-red-600"
                    title="Delete plan"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              )}
              
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">
                    ${plan.price}
                  </span>
                  <span className="text-gray-500">/month</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features?.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe(plan.id)}
                disabled={subscribed || isLoading}
                className={`w-full btn ${
                  subscribed
                    ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                    : 'btn-primary'
                } disabled:opacity-50`}
              >
                {subscribed ? (
                  'Subscribed'
                ) : isLoading ? (
                  'Processing...'
                ) : (
                  <>
                    <CreditCard className="w-4 h-4 mr-2 inline" />
                    Subscribe Now
                  </>
                )}
              </button>
            </div>
          )
        })}
      </div>

      {/* Add Plan Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Plan"
      >
        <PlanForm
          onSubmit={handleAddPlan}
          onCancel={() => setShowAddModal(false)}
          isLoading={isLoading}
        />
      </Modal>

      {/* Edit Plan Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false)
          setEditingPlan(null)
        }}
        title="Edit Plan"
      >
        <PlanForm
          plan={editingPlan}
          onSubmit={handleEditPlan}
          onCancel={() => {
            setShowEditModal(false)
            setEditingPlan(null)
          }}
          isLoading={isLoading}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false)
          setPlanToDelete(null)
        }}
        onConfirm={confirmDeletePlan}
        title="Delete Plan"
        message={`Are you sure you want to delete the "${plans.find(p => p.id === planToDelete)?.name || 'selected'}" plan? This action cannot be undone and will affect all users currently subscribed to this plan.`}
        confirmText="Delete Plan"
        cancelText="Cancel"
        isLoading={isLoading}
      />
    </div>
  )
}

export default Plans
