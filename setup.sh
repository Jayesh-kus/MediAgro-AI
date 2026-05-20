#!/bin/bash

# Setup script for MediAgro AI Backend and Frontend

echo "🚀 Setting up MediAgro AI..."

# Step 1: Install Backend Dependencies
echo ""
echo "📦 Installing Python dependencies..."
cd backend
pip3 install -r requirements.txt

# Step 2: Start Backend Server (in background)
echo ""
echo "🔧 Starting backend server..."
uvicorn main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!
echo "Backend server started with PID: $BACKEND_PID"
echo "Backend running at: http://localhost:8000"

# Wait a moment for backend to start
sleep 3

# Step 3: Install Frontend Dependencies (if needed)
echo ""
echo "📦 Checking frontend dependencies..."
cd ..
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi

# Step 4: Start Frontend Server (in background)
echo ""
echo "🎨 Starting frontend server..."
npm run dev &
FRONTEND_PID=$!
echo "Frontend server started with PID: $FRONTEND_PID"
echo "Frontend running at: http://localhost:5173"

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Server Information:"
echo "   Backend:  http://localhost:8000"
echo "   Frontend: http://localhost:5173"
echo "   API Docs: http://localhost:8000/docs"
echo ""
echo "To stop servers, run: kill $BACKEND_PID $FRONTEND_PID"
