const backend = "http://localhost:8000";

async function upload(url, formData) {
  try {
    const res = await fetch(`${backend}${url}`, {
      method: "POST",
      body: formData
    });
    return await res.json();
  } catch (err) {
    console.error(err);
    return { error: true };
  }
}

function showDownload(div, data, color="blue") {
  if (data.download_url) {
    div.innerHTML = `
      <a href="${backend}${data.download_url}" 
         target="_blank"
         class="text-${color}-700 font-semibold underline">
         Download file
      </a>`;
  } else {
    div.innerText = "Error processing file";
  }
}