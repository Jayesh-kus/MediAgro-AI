"""
FastAPI Backend for AI Disease Detection System
This server handles image uploads and uses Google Gemini Vision API to detect diseases.
"""

import os
import base64
import json
import re
from pathlib import Path
from typing import Optional
from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables from .env file in the backend directory
env_path = Path(__file__).resolve().parent / '.env'
load_dotenv(dotenv_path=env_path)

# Initialize FastAPI app
app = FastAPI(
    title="MediAgro AI Disease Detection API",
    description="AI-powered disease detection for plants and skin conditions using Google Gemini",
    version="1.0.0"
)

# Configure CORS to allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:3000", "http://127.0.0.1:5173"],  # Add your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Get API key from environment variable
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY environment variable is not set! Please create a .env file with your Google Gemini API key.")

# Configure Gemini API
genai.configure(api_key=GEMINI_API_KEY)


# Response model matching frontend expectations
class DiseasePredictionResponse(BaseModel):
    category: str
    disease: str
    confidence: str
    symptoms: str
    causes: str
    treatment: str
    prevention: str


def encode_image_to_base64(image_bytes: bytes) -> str:
    """
    Convert image bytes to base64 string.
    
    Args:
        image_bytes: Raw image file bytes
        
    Returns:
        Base64 encoded string with data URL prefix
    """
    base64_image = base64.b64encode(image_bytes).decode('utf-8')
    return f"data:image/jpeg;base64,{base64_image}"


def create_analysis_prompt(category: str) -> str:
    """
    Create a detailed prompt for AI analysis based on category.
    
    Args:
        category: Either 'plant' or 'skin'
        
    Returns:
        Formatted prompt string for AI
    """
    if category == "plant":
        return """Analyze this plant image and identify any diseases or health issues. 
Please provide a detailed analysis in the following JSON format:
{
    "disease": "Name of the disease or 'Healthy' if no disease detected",
    "confidence": "Confidence percentage (e.g., '85%')",Set-ExecutionPolicy RemoteSigned
    "symptoms": "Detailed description of visible symptoms",
    "causes": "What causes this disease (pathogens, environmental factors, etc.)",
    "treatment": "Recommended treatment methods and steps",
    "prevention": "How to prevent this disease in the future"
}

Be specific and provide actionable advice. If the plant appears healthy, indicate that clearly."""
    
    else:  # skin
        return """Analyze this skin condition image and identify any diseases or conditions. 
Please provide a detailed medical analysis in the following JSON format:
{
    "disease": "Name of the skin condition or 'Normal' if healthy",
    "confidence": "Confidence percentage (e.g., '88%')",
    "symptoms": "Detailed description of visible symptoms and characteristics",
    "causes": "What causes this condition (genetics, environmental factors, triggers, etc.)",
    "treatment": "Recommended treatment methods (note: this is informational, not medical advice)",
    "prevention": "How to prevent or manage this condition"
}

Be specific and provide helpful information. Always remind that this is for informational purposes only and professional medical consultation is recommended."""
    
    return ""


async def analyze_with_gemini(base64_image: str, category: str, mime_type: str = "image/jpeg") -> dict:
    """
    Send image to Google Gemini Vision API for analysis.
    
    Args:
        base64_image: Base64 encoded image string (with data URL prefix)
        category: Either 'plant' or 'skin'
        mime_type: MIME type of the image (image/jpeg, image/png, etc.)
        
    Returns:
        Dictionary with disease analysis results
    """
    try:
        prompt = create_analysis_prompt(category)
        
        # Initialize Gemini model - using gemini-2.5-flash (supports vision and is fast)
        # Note: gemini-1.5-flash is not available, using gemini-2.5-flash instead
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        # Extract base64 data from data URL if present
        if base64_image.startswith('data:'):
            # Extract MIME type from data URL if available
            if ';base64,' in base64_image:
                mime_part = base64_image.split(';base64,')[0].replace('data:', '')
                if mime_part:
                    mime_type = mime_part
            # Remove data URL prefix (e.g., "data:image/jpeg;base64,")
            base64_data = base64_image.split(',')[-1]
        else:
            base64_data = base64_image
        
        # Decode base64 to bytes
        image_bytes = base64.b64decode(base64_data)
        
        # Create the image part for Gemini using PIL Image
        from PIL import Image
        import io
        
        # Convert bytes to PIL Image
        image = Image.open(io.BytesIO(image_bytes))
        
        # Call Gemini Vision API with proper format
        response = model.generate_content([prompt, image])
        
        # Extract the response text - handle potential None response
        if not response or not hasattr(response, 'text') or not response.text:
            raise Exception("Gemini API returned empty response. Please check your API key and try again.")
        
        analysis_text = response.text
        
        # Try to parse JSON from the response
        # The AI might return JSON or text, so we need to handle both
        # Try to extract JSON from the response (handle nested braces)
        json_match = re.search(r'\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}', analysis_text, re.DOTALL)
        if json_match:
            try:
                result = json.loads(json_match.group())
            except json.JSONDecodeError:
                # If JSON parsing fails, create a structured response from text
                result = parse_text_response(analysis_text)
        else:
            result = parse_text_response(analysis_text)
        
        # Ensure all required fields are present
        return {
            "disease": result.get("disease", "Unknown"),
            "confidence": result.get("confidence", "N/A"),
            "symptoms": result.get("symptoms", "Unable to determine symptoms"),
            "causes": result.get("causes", "Unable to determine causes"),
            "treatment": result.get("treatment", "Please consult a professional"),
            "prevention": result.get("prevention", "General prevention practices recommended")
        }
        
    except Exception as e:
        import traceback
        error_details = str(e)
        traceback_str = traceback.format_exc()
        print(f"Gemini API Error: {error_details}")
        print(f"Traceback: {traceback_str}")
        raise HTTPException(
            status_code=500,
            detail=f"Error analyzing image with Gemini AI: {error_details}"
        )


def parse_text_response(text: str) -> dict:
    """
    Parse AI text response into structured format.
    Fallback method if JSON parsing fails.
    
    Args:
        text: Raw AI response text
        
    Returns:
        Dictionary with parsed information
    """
    result = {
        "disease": "Unknown",
        "confidence": "N/A",
        "symptoms": "",
        "causes": "",
        "treatment": "",
        "prevention": ""
    }
    
    # Simple text parsing (can be improved)
    lines = text.split('\n')
    for line in lines:
        line_lower = line.lower()
        if 'disease' in line_lower or 'condition' in line_lower:
            result["disease"] = line.split(':')[-1].strip() if ':' in line else line.strip()
        elif 'confidence' in line_lower or '%' in line:
            result["confidence"] = line.split(':')[-1].strip() if ':' in line else line.strip()
        elif 'symptom' in line_lower:
            result["symptoms"] = line.split(':')[-1].strip() if ':' in line else line.strip()
        elif 'cause' in line_lower:
            result["causes"] = line.split(':')[-1].strip() if ':' in line else line.strip()
        elif 'treatment' in line_lower or 'treat' in line_lower:
            result["treatment"] = line.split(':')[-1].strip() if ':' in line else line.strip()
        elif 'prevent' in line_lower:
            result["prevention"] = line.split(':')[-1].strip() if ':' in line else line.strip()
    
    return result


@app.get("/")
async def root():
    """Health check endpoint."""
    return {
        "message": "MediAgro AI Disease Detection API",
        "status": "running",
        "version": "1.0.0"
    }


@app.get("/health")
async def health_check():
    """Health check endpoint for monitoring."""
    return {"status": "healthy"}


@app.post("/predict", response_model=DiseasePredictionResponse)
async def predict_disease(
    image: UploadFile = File(..., description="Image file to analyze"),
    category: str = Form(..., description="Category: 'plant' or 'skin'")
):
    """
    Analyze uploaded image for disease detection.
    
    Args:
        image: Image file (JPEG or PNG)
        category: Either 'plant' or 'skin'
        
    Returns:
        DiseasePredictionResponse with analysis results
    """
    # Validate category
    if category not in ["plant", "skin"]:
        raise HTTPException(
            status_code=400,
            detail="Category must be either 'plant' or 'skin'"
        )
    
    # Validate image file type
    if not image.content_type or image.content_type not in ["image/jpeg", "image/jpg", "image/png"]:
        raise HTTPException(
            status_code=400,
            detail="Invalid image format. Please upload a JPEG or PNG image."
        )
    
    try:
        # Read image file
        image_bytes = await image.read()
        
        # Check file size (limit to 10MB)
        if len(image_bytes) > 10 * 1024 * 1024:
            raise HTTPException(
                status_code=400,
                detail="Image file is too large. Maximum size is 10MB."
            )
        
        # Convert image to base64
        base64_image = encode_image_to_base64(image_bytes)
        
        # Get MIME type from uploaded file
        mime_type = image.content_type or "image/jpeg"
        
        # Analyze with Gemini Vision API
        analysis_result = await analyze_with_gemini(base64_image, category, mime_type)
        
        # Return response matching frontend structure
        return DiseasePredictionResponse(
            category=category,
            disease=analysis_result["disease"],
            confidence=analysis_result["confidence"],
            symptoms=analysis_result["symptoms"],
            causes=analysis_result["causes"],
            treatment=analysis_result["treatment"],
            prevention=analysis_result["prevention"]
        )
        
    except HTTPException:
        # Re-raise HTTP exceptions
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error processing image: {str(e)}"
        )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
