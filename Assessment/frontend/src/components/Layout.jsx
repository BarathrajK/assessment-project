import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../store/slices/authSlice'
import { User, LogOut, CreditCard, Users, Home } from 'lucide-react'
import Modal from './Modal'

const Layout = ({ children }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { user, isAuthenticated } = useSelector((state) => state.auth)
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
    setShowLogoutModal(false)
  }

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="text-xl font-bold text-primary-600">
                SubscriptionHub
              </Link>
              
              {isAuthenticated && (
                <div className="hidden md:flex ml-10 space-x-8">
                  <Link
                    to="/dashboard"
                    className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${
                      isActive('/dashboard')
                        ? 'text-primary-600 border-b-2 border-primary-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <Home className="w-4 h-4 mr-2" />
                    Dashboard
                  </Link>
                  <Link
                    to="/plans"
                    className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${
                      isActive('/plans')
                        ? 'text-primary-600 border-b-2 border-primary-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    Plans
                  </Link>
                  {user?.role === 'admin' && (
                    <Link
                      to="/admin/subscriptions"
                      className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${
                        isActive('/admin/subscriptions')
                          ? 'text-primary-600 border-b-2 border-primary-600'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <Users className="w-4 h-4 mr-2" />
                      Admin
                    </Link>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <User className="w-5 h-5 text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">
                      {user?.name}
                    </span>
                    {user?.role === 'admin' && (
                      <span className="px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded-full">
                        Admin
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => setShowLogoutModal(true)}
                    className="flex items-center space-x-2 text-gray-500 hover:text-gray-700"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Logout</span>
                  </button>
                </div>
              ) : (
                <div className="flex space-x-4">
                  <Link
                    to="/login"
                    className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="btn btn-primary text-sm"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>

      {/* Logout Confirmation Modal */}
      <Modal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        title="Confirm Logout"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Are you sure you want to logout? You will need to sign in again to access your account.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setShowLogoutModal(false)}
              className="btn btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleLogout}
              className="btn btn-danger flex-1"
            >
              Logout
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Layout
