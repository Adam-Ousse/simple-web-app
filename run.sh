#!/bin/bash
# MPGA Web Application - Local Development Server

echo "========================================"
echo "  MPGA - Make Pluto Great Again"
echo "  Starting Development Server..."
echo "========================================"
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
    echo ""
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate
echo ""

# Install dependencies
echo "Installing dependencies..."
pip install -r requirements.txt
echo ""

# Run the application
echo "Starting Flask application..."
echo ""
echo "========================================"
echo "  Server running at http://localhost:8080"
echo "  Press Ctrl+C to stop"
echo "========================================"
echo ""
python app.py
