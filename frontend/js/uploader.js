const dropArea = document.getElementById("drop-area")
const fileInput = document.getElementById("fileElem")
const fileListContainer = document.getElementById("fileList") // sortable uploaded files
const preview = document.getElementById("preview")           // static PDF pages
let filesList = []

// Click to upload
dropArea.addEventListener("click", (e) => {
  if(e.target.tagName !== "BUTTON"){
    fileInput.click()
  }
})

// File input change
fileInput.addEventListener("change", (e) => {
  addFiles(e.target.files)
})

// Drag & drop
dropArea.addEventListener("dragover", (e) => {
  e.preventDefault()
  dropArea.classList.add("bg-blue-50")
})
dropArea.addEventListener("dragleave", () => {
  dropArea.classList.remove("bg-blue-50")
})
dropArea.addEventListener("drop", (e) => {
  e.preventDefault()
  dropArea.classList.remove("bg-blue-50")
  addFiles(e.dataTransfer.files)
})

// Add files to list
function addFiles(newFiles) {
  for(const file of newFiles){
    filesList.push(file)

    if(file.type === "application/pdf"){
      renderPDF(file) // append pages to #preview
    }
  }
  renderFiles()
}

// Render uploaded files (sortable)
function renderFiles() {
  fileListContainer.innerHTML = ""

  filesList.forEach((file,index)=>{
    const item = document.createElement("div")
    item.className = "flex justify-between items-center bg-gray-100 p-2 rounded mb-2 cursor-move"
    item.innerHTML = `
      <span>${file.name}</span>
      <button onclick="removeFile(${index})" class="text-red-500">✕</button>
    `
    fileListContainer.appendChild(item)
  })

  enableSorting()
}

// Remove a file
function removeFile(index){
  filesList.splice(index,1)
  renderFiles()
}

// Make uploaded files sortable
function enableSorting(){
  Sortable.create(fileListContainer, {
    animation:150,
    onEnd: (evt) => {
      const moved = filesList.splice(evt.oldIndex,1)[0]
      filesList.splice(evt.newIndex,0,moved)
    }
  })
}

// Get current files
function getFiles(){
  return filesList
}

// Render PDF pages (static, not sortable)
async function renderPDF(file){
  const fileReader = new FileReader()

  fileReader.onload = async function(){
    const typedarray = new Uint8Array(this.result)
    const pdf = await pdfjsLib.getDocument(typedarray).promise

    for(let i=1; i<=pdf.numPages; i++){
      const page = await pdf.getPage(i)
      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d")
      const viewport = page.getViewport({ scale: 0.4 })
      canvas.width = viewport.width
      canvas.height = viewport.height

      await page.render({
        canvasContext: ctx,
        viewport: viewport
      }).promise

      canvas.className = "border rounded shadow w-full hover:scale-105 cursor-pointer"
      preview.appendChild(canvas)
    }
  }

  fileReader.readAsArrayBuffer(file)
}