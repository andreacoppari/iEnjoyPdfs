from pypdf import PdfReader, PdfWriter
from pathlib import Path
import uuid

UPLOAD_DIR = Path("/tmp/uploads")
OUTPUT_DIR = Path("/tmp/outputs")

UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)


def split_pdf(file_path: Path, pages: list[int]):
    reader = PdfReader(file_path)
    writer = PdfWriter()

    for page_num in pages:
        if 0 <= page_num < len(reader.pages):
            writer.add_page(reader.pages[page_num])

    output_file = OUTPUT_DIR / f"{uuid.uuid4()}.pdf"
    with open(output_file, "wb") as f:
        writer.write(f)

    return output_file