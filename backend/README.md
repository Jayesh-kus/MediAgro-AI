# MediAgro AI Backend

FastAPI backend server for AI-powered disease detection system.

## Features

- 🚀 FastAPI server with async support
- 🖼️ Image upload and processing
- 🤖 OpenAI Vision API integration
- 🌐 CORS support for React frontend
- 📝 Detailed disease analysis (symptoms, causes, treatment, prevention)

## Setup Instructions

### 1. Install Python Dependencies

Make sure you have Python 3.8+ installed. Then install the required packages:

```bash
cd backend
pip install -r requirements.txt
```

Or using a virtual environment (recommended):

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Configure Environment Variables

1. Create a `.env` file in the `backend/` directory:
   ```bash
   touch .env
   ```

2. Edit `.env` and add your Google Gemini API key:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

   Make sure this value is a valid Google Gemini API key.

   **Note:** Make sure `.env` is in your `.gitignore` (already included) to keep your API key secure!

### 3. Run the Server

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The server will start at `http://localhost:8000`

### 4. Test the API

You can test the API using:

- **API Documentation**: Visit `http://localhost:8000/docs` for interactive Swagger UI
- **Health Check**: `http://localhost:8000/health`
- **Root**: `http://localhost:8000/`

## API Endpoints

### POST /predict

Analyze an image for disease detection.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body:
  - `image`: Image file (JPEG or PNG, max 10MB)
  - `category`: String, either `"plant"` or `"skin"`

**Response:**
```json
{
  "category": "plant",
  "disease": "Early Blight",
  "confidence": "92%",
  "symptoms": "Dark brown spots with concentric rings...",
  "causes": "Caused by the fungus Alternaria solani...",
  "treatment": "Remove and destroy infected leaves...",
  "prevention": "Use disease-resistant varieties..."
}
```

**Example using curl:**
```bash
curl -X POST "http://localhost:8000/predict" \
  -F "image=@path/to/image.jpg" \
  -F "category=plant"
```

## Project Structure

```
backend/
├── main.py              # FastAPI application
├── requirements.txt     # Python dependencies
├── .env.example        # Example environment variables
├── .env                # Your actual environment variables (not in git)
└── README.md           # This file
```

## Configuration

### Hugging Face Models

The default models are:
- `Salesforce/blip-image-captioning-large` for image understanding
- `mistralai/Mistral-7B-Instruct-v0.2` for text generation

You can change these models in the `analyze_with_huggingface` function in `main.py` if needed.

## Troubleshooting

### Common Issues

1. **"HUGGINGFACE_API_KEY environment variable is not set"**
   - Make sure you created a `.env` file with your API key
   - Check that the `.env` file is in the `backend/` directory
   - Verify the key name is `HUGGINGFACE_API_KEY`
   - Get your token from: https://huggingface.co/settings/tokens

2. **"Module not found" errors**
   - Make sure you installed all dependencies: `pip install -r requirements.txt`
   - Check that you're using the correct Python environment

3. **CORS errors from frontend**
   - Make sure the frontend URL is in the `allow_origins` list in `main.py`
   - Default includes: `http://localhost:5173` (Vite default port)

4. **Image upload errors**
   - Check file size (max 10MB)
   - Ensure image is JPEG or PNG format
   - Verify the image file is not corrupted

## Development

### Running with Auto-reload

The `--reload` flag enables auto-reload on code changes:

```bash
uvicorn main:app --reload
```

### Production Deployment

For production, use a production ASGI server like Gunicorn with Uvicorn workers:

```bash
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker
```

## License

Part of the MediAgro AI project.
