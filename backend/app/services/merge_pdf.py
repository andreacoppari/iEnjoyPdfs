from pypdf import PdfReader, PdfWriter
from pathlib import Path
import uuid

UPLOAD_DIR = Path("/tmp/uploads")
OUTPUT_DIR = Path("/tmp/outputs")

UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)


def merge_pdfs(files):
    writer = PdfWriter()

    for file_path in files:
        reader = PdfReader(file_path)
        for page in reader.pages:
            writer.add_page(page)

    output_file = OUTPUT_DIR / f"{uuid.uuid4()}.pdf"

    with open(output_file, "wb") as f:
        writer.write(f)

    return output_file