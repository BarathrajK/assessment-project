import React, { useState, useEffect } from 'react'
import { Plus, X } from 'lucide-react'

const PlanForm = ({ plan, onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    features: [''],
    duration: 30,
    active: true
  })

  useEffect(() => {
    if (plan) {
      setFormData({
        name: plan.name || '',
        price: plan.price || '',
        features: plan.features || [''],
        duration: plan.duration || 30,
        active: plan.active !== undefined ? plan.active : true
      })
    }
  }, [plan])

  const handleFeatureChange = (index, value) => {
    const newFeatures = [...formData.features]
    newFeatures[index] = value
    setFormData({ ...formData, features: newFeatures })
  }

  const addFeature = () => {
    setFormData({ ...formData, features: [...formData.features, ''] })
  }

  const removeFeature = (index) => {
    const newFeatures = formData.features.filter((_, i) => i !== index)
    setFormData({ ...formData, features: newFeatures })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Filter out empty features
    const validFeatures = formData.features.filter(feature => feature.trim() !== '')
    
    onSubmit({
      ...formData,
      price: parseFloat(formData.price),
      features: validFeatures,
      duration: parseInt(formData.duration)
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Plan Name
        </label>
        <input
          type="text"
          required
          className="input"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="e.g., Professional"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Price ($/month)
        </label>
        <input
          type="number"
          step="0.01"
          min="0"
          required
          className="input"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          placeholder="29.99"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Duration (days)
        </label>
        <input
          type="number"
          min="1"
          required
          className="input"
          value={formData.duration}
          onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
          placeholder="30"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Features
        </label>
        <div className="space-y-2">
          {formData.features.map((feature, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                className="input flex-1"
                value={feature}
                onChange={(e) => handleFeatureChange(index, e.target.value)}
                placeholder="e.g., Unlimited projects"
              />
              {formData.features.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeFeature(index)}
                  className="p-2 text-red-600 hover:text-red-800"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addFeature}
            className="flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Feature
          </button>
        </div>
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="active"
          className="mr-2"
          checked={formData.active}
          onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
        />
        <label htmlFor="active" className="text-sm text-gray-700">
          Active (visible to users)
        </label>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-secondary flex-1"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="btn btn-primary flex-1 disabled:opacity-50"
        >
          {isLoading ? 'Saving...' : (plan ? 'Update Plan' : 'Create Plan')}
        </button>
      </div>
    </form>
  )
}

export default PlanForm
