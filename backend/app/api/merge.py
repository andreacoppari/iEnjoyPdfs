from fastapi import APIRouter, UploadFile, File
from typing import List
from pathlib import Path
from ..services.merge_pdf import merge_pdfs, UPLOAD_DIR

router = APIRouter()


@router.post("/merge")
async def merge(files: List[UploadFile] = File(..., description="Upload one or more PDFs")):
    saved_files = []

    for file in files:
        path = UPLOAD_DIR / file.filename
        with open(path, "wb") as f:
            f.write(await file.read())
        saved_files.append(path)

    output = merge_pdfs(saved_files)

    return {"download_url": f"/download/{output.name}"}