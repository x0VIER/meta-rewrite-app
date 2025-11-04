from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Add CORS middleware to allow the frontend (running on a different port) to access the backend
origins = [
    "http://localhost:3000",  # Frontend development server
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/status")
def get_status():
    return {"status": "Backend is running", "service": "FastAPI"}

@app.post("/api/upload")
async def upload_file(file: UploadFile = File(...)):
    # Placeholder for file processing and metadata operations
    # The file content would typically be saved to the /tmp/metaapp volume
    # For now, we just acknowledge the upload
    return {"filename": file.filename, "message": "File uploaded successfully (placeholder)"}

@app.post("/api/strip-metadata")
async def strip_metadata():
    return {"message": "Metadata stripped (placeholder)"}

@app.post("/api/rewrite-metadata")
async def rewrite_metadata():
    return {"message": "Metadata rewritten (placeholder)"}

@app.post("/api/swap-metadata")
async def swap_metadata():
    return {"message": "Metadata swapped (placeholder)"}

# Note: In a real application, you would need to handle file saving,
# metadata extraction/manipulation, and serving the processed file back to the user.
# The /tmp/metaapp volume is available for temporary storage.
