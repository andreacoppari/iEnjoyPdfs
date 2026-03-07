async function renderPDF(file) {
  const preview = document.getElementById("preview")
  
  // Clear previous previews
  preview.innerHTML = ""

  const fileReader = new FileReader()

  fileReader.onload = async function() {
    const typedarray = new Uint8Array(this.result)
    const pdf = await pdfjsLib.getDocument(typedarray).promise

    // Container for this PDF
    const pdfContainer = document.createElement("div")
    pdfContainer.className = "mb-6"

    // Grid container for pages
    const pagesContainer = document.createElement("div")
    pagesContainer.className = "grid grid-cols-4 gap-4"
    pdfContainer.appendChild(pagesContainer)

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i)
      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d")
      const viewport = page.getViewport({ scale: 0.4 })
      canvas.height = viewport.height
      canvas.width = viewport.width

      await page.render({
        canvasContext: ctx,
        viewport: viewport
      }).promise

      canvas.className = "border rounded shadow w-full hover:scale-105 cursor-pointer"
      pagesContainer.appendChild(canvas)
    }

    preview.appendChild(pdfContainer)
  }

  fileReader.readAsArrayBuffer(file)
}