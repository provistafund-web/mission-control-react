#!/bin/bash
# Start React Dashboard

cd ~/Desktop/OpenClaw-Output/mission-control-react

echo "🚀 Starting Mission Control React Dashboard..."
echo ""
echo "Building for production..."
npm run build

echo ""
echo "✅ Build complete!"
echo ""
echo "Starting development server..."
echo "Open http://localhost:3000 in your browser"
echo ""
npm run dev
