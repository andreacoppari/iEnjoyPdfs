// pdfPreviewSplit.js
(() => {
  let uploadedFile = null;
  let selectedPages = [];

  const previewContainer = document.getElementById("preview");
  const fileElemSplit = document.getElementById("fileElem"); // renamed to avoid conflict
  const selectedPagesDisplay = document.getElementById("selectedPagesDisplay");

  // Handle file selection
  fileElemSplit.addEventListener("change", (e) => handleFiles(e.target.files));

  function handleFiles(files) {
    if (!files || !files.length) return;
    uploadedFile = files[0];
    selectedPages = [];
    renderPDF(uploadedFile);
  }

  async function renderPDF(file) {
    previewContainer.innerHTML = "Loading PDF...";
    const fileReader = new FileReader();

    fileReader.onload = async function() {
      const typedarray = new Uint8Array(this.result);
      const pdf = await pdfjsLib.getDocument(typedarray).promise;

      const pdfContainer = document.createElement("div");
      pdfContainer.className = "mb-6";

      const pagesContainer = document.createElement("div");
      pagesContainer.className = "grid grid-cols-4 gap-4"; // 4 columns
      pdfContainer.appendChild(pagesContainer);

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const viewport = page.getViewport({ scale: 0.4 });
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        await page.render({ canvasContext: ctx, viewport }).promise;

        canvas.className = "border rounded shadow w-full hover:scale-105 cursor-pointer";
        canvas.dataset.pageNumber = i - 1;

        canvas.addEventListener("click", () => togglePageSelection(i - 1, canvas));

        // Overlay page number
        const wrapper = document.createElement("div");
        wrapper.className = "relative";
        const label = document.createElement("div");
        label.className = "absolute top-1 left-1 bg-white bg-opacity-70 px-1 rounded text-xs";
        label.innerText = i;
        wrapper.appendChild(canvas);
        wrapper.appendChild(label);

        pagesContainer.appendChild(wrapper);
      }

      previewContainer.innerHTML = "";
      previewContainer.appendChild(pdfContainer);

      updateSelectedPagesDisplay();
    };

    fileReader.readAsArrayBuffer(file);
  }

  function togglePageSelection(pageNumber, canvas) {
    const index = selectedPages.indexOf(pageNumber);
    if (index === -1) {
      selectedPages.push(pageNumber);
      canvas.classList.add("border-green-500", "border-4");
    } else {
      selectedPages.splice(index, 1);
      canvas.classList.remove("border-green-500", "border-4");
    }
    updateSelectedPagesDisplay();
  }

  function updateSelectedPagesDisplay() {
    if (selectedPages.length === 0) {
      selectedPagesDisplay.innerText = "Selected pages: None";
    } else {
      const pagesText = selectedPages.slice().sort((a,b) => a-b).map(p => p+1).join(", ");
      selectedPagesDisplay.innerText = "Selected pages: " + pagesText;
    }
  }

  document.getElementById("splitBtn").onclick = async () => {
    if (!uploadedFile) return alert("Upload a PDF first");
    if (selectedPages.length === 0) return alert("Select at least one page");

    const formData = new FormData();
    formData.append("file", uploadedFile);
    formData.append("pages", selectedPages.join(","));

    const data = await upload("/tools/split", formData);
    showDownload(document.getElementById("result"), data, "green");
  };

})();