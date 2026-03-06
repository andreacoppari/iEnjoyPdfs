from fastapi import APIRouter, UploadFile, File
from pathlib import Path
from ..services.pdf_to_jpg import pdf_to_jpg, UPLOAD_DIR
from fastapi.responses import FileResponse
import zipfile
import uuid

router = APIRouter()


@router.post("/pdf-to-jpg")
async def convert_pdf(file: UploadFile = File(..., description="PDF file to convert")):
    path = UPLOAD_DIR / file.filename
    with open(path, "wb") as f:
        f.write(await file.read())

    images = pdf_to_jpg(path)

    # If multiple pages, zip them
    if len(images) > 1:
        zip_name = f"{uuid.uuid4()}.zip"
        zip_path = UPLOAD_DIR / zip_name
        with zipfile.ZipFile(zip_path, "w") as zipf:
            for img in images:
                zipf.write(img, img.name)
        return {"download_url": f"/download/{zip_name}"}
    else:
        return {"download_url": f"/download/{images[0].name}"}