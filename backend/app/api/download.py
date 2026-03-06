from fastapi import APIRouter
from fastapi.responses import FileResponse
from pathlib import Path

router = APIRouter()

OUTPUT_DIR = Path("/tmp/outputs")


@router.get("/download/{filename}")
def download_file(filename: str):
    file_path = OUTPUT_DIR / filename
    return FileResponse(file_path, media_type="application/pdf", filename=filename)