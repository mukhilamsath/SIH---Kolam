🧠 SIH2025 – KolamAI: Pattern Recognition & Generation System
📌 Problem Statement

Kolams (also known as muggu, rangoli, and rangavalli) are an integral part of Indian cultural heritage. These patterns are traditionally hand-drawn using grids of dots, incorporating symmetry, repetition, and geometric reasoning.

The challenge is to develop a computational system that:

Identifies the underlying design principles of Kolam patterns
Analyzes symmetry and geometric structure
Recreates and generates Kolam designs programmatically
🎯 Objective

To build an intelligent system that can:

Analyze Kolam images and detect patterns
Understand symmetry, dot-grid structures, and repetition
Reconstruct Kolam designs digitally
Generate new Kolam patterns using computational techniques
🚀 Features
📷 Kolam Image Processing & Recognition
📐 Symmetry Detection (Rotational & Reflective)
🔢 Dot Grid Identification
🧩 Pattern Reconstruction Algorithm
🎨 Kolam Generator (Custom Design Creation)
🌐 Web Interface for User Interaction
🛠️ Tech Stack
👨‍💻 Backend
Python
FastAPI
🤖 Machine Learning / Image Processing
OpenCV
NumPy
TensorFlow / PyTorch (optional for advanced models)
🌐 Frontend
HTML, CSS, JavaScript
(Optional: React / Streamlit)
🗄️ Database
PostgreSQL / MySQL
🧩 System Architecture
Input Module
Upload Kolam image or define grid parameters
Preprocessing
Image cleaning (grayscale, thresholding)
Edge detection
Pattern Analysis
Detect dot grid
Identify symmetry and repetition
Reconstruction Engine
Convert pattern into digital representation
Store coordinates and structure
Generation Module
Generate new Kolam designs based on rules
User Interface
Display generated/reconstructed Kolams
📊 Use Cases
Digital preservation of traditional art
Educational tools for learning Kolam drawing
AI-based design generation
Cultural heritage research
🔍 Future Enhancements
🧠 Deep Learning-based pattern generation (GANs)
📱 Mobile application with AR drawing assistance
🌍 Region-based Kolam style classification
🎤 Voice-guided Kolam tutorials
🧪 Installation & Setup
# Clone the repository
git clone https://github.com/your-username/SIH2025-KolamAI-Generator.git

# Navigate to project folder
cd SIH2025-KolamAI-Generator

# Create virtual environment
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the application

uvicorn main:app --reload

📁 Project Structure
├── app/
│   ├── main.py
│   ├── routes/
│   ├── services/
│   ├── models/
│   └── utils/
├── static/
├── templates/
├── requirements.txt
└── README.md

👥 Team Details

Team Name: KOKO
Members:
KAMALI SREE
HARISREE T
MUKHIL AMSATH P K
NITHIVARSHA T P
PURUSHORTAMAN B
SRISARAN J S

🏆 Smart India Hackathon 2025

This project is developed as part of SIH 2025, focusing on leveraging technology to preserve and enhance India's cultural heritage through AI and computational design.

📜 License

This project is open-source and available under the MIT License.
