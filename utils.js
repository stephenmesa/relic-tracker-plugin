export function downloadTxtFile(text, filename) {
  // 1. Create a Blob from the text string
  const blob = new Blob([text], { type: 'text/plain' });

  // 2. Create a temporary URL for the Blob
  const url = URL.createObjectURL(blob);

  // 3. Create an invisible anchor element
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;

  // 4. Temporarily append the link to the DOM (required for Firefox)
  document.body.appendChild(link);

  // 5. Programmatically click the link to trigger the download
  link.click();

  // 6. Clean up the DOM and free up memory
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}
