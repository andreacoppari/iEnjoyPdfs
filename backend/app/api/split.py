from fastapi import APIRouter, UploadFile, File, Form
from typing import List
from pathlib import Path
from ..services.split_pdf import split_pdf, UPLOAD_DIR

router = APIRouter()


@router.post("/split")
async def split(
    file: UploadFile = File(..., description="PDF file to split"),
    pages: str = Form(..., description="Comma-separated page numbers, e.g. 0,2,4")
):
    path = UPLOAD_DIR / file.filename
    with open(path, "wb") as f:
        f.write(await file.read())

    page_list = [int(p.strip()) for p in pages.split(",") if p.strip().isdigit()]

    output = split_pdf(path, page_list)

    return {"download_url": f"/download/{output.name}"}