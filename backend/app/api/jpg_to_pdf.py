from fastapi import APIRouter, UploadFile, File
from typing import List
from pathlib import Path
from ..services.jpg_to_pdf import jpg_to_pdf, UPLOAD_DIR

router = APIRouter()


@router.post("/jpg-to-pdf")
async def convert(files: List[UploadFile] = File(...)):
    saved_files = []

    for file in files:
        path = UPLOAD_DIR / file.filename
        with open(path, "wb") as f:
            f.write(await file.read())
        saved_files.append(path)

    output = jpg_to_pdf(saved_files)

    return {"download_url": f"/download/{output.name}"}