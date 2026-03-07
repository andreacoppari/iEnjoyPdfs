from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api import jpg_to_pdf, merge, download, pdf_to_jpg, split

app = FastAPI(title="iEnjoyPdfs API")


origins = [
    "http://localhost:8080",
    "http://localhost:8080"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(jpg_to_pdf.router, prefix="/tools")
app.include_router(merge.router, prefix="/tools")
app.include_router(pdf_to_jpg.router, prefix="/tools")
app.include_router(split.router, prefix="/tools")
app.include_router(download.router)