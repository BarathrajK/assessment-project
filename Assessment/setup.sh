#!/bin/bash

echo "🚀 Setting up Subscription Management Dashboard..."

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install

cd ..

echo "✅ Dependencies installed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Set up your PostgreSQL database"
echo "2. Copy backend/.env.example to backend/.env and configure your database settings"
echo "3. Run 'cd backend && npm run migrate' to create database tables"
echo "4. Run 'cd backend && npm run seed' to populate sample plans"
echo "5. Run 'npm run dev' to start both frontend and backend servers"
echo ""
echo "🌐 Application will be available at:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5000"
