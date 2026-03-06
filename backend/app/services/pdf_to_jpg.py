from pdf2image import convert_from_path
from pathlib import Path
import uuid

UPLOAD_DIR = Path("/tmp/uploads")
OUTPUT_DIR = Path("/tmp/outputs")

UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)


def pdf_to_jpg(file_path: Path, dpi: int = 200):
    images = convert_from_path(file_path, dpi=dpi)
    output_files = []

    for i, img in enumerate(images):
        output_file = OUTPUT_DIR / f"{uuid.uuid4()}_page_{i+1}.jpg"
        img.save(output_file, "JPEG")
        output_files.append(output_file)

    return output_files