from pathlib import Path
import uuid
from PIL import Image

UPLOAD_DIR = Path("/tmp/uploads")
OUTPUT_DIR = Path("/tmp/outputs")

UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)


def jpg_to_pdf(images):
    image_list = []
    
    for img_path in images:
        img = Image.open(img_path).convert("RGB")
        image_list.append(img)

    output_file = OUTPUT_DIR / f"{uuid.uuid4()}.pdf"

    first = image_list[0]
    rest = image_list[1:]

    first.save(output_file, save_all=True, append_images=rest)

    return output_file