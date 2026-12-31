async function loadDownloads() {
  const status = document.getElementById("download-status");
  const list = document.getElementById("download-list");
  if (!status || !list) return;
  const sessionId = new URLSearchParams(window.location.search).get("session_id");
  if (!sessionId) {
    status.textContent = "This page needs the Stripe session from checkout. Open it from the payment redirect.";
    return;
  }
  try {
    const res = await fetch("/api/fulfill?session_id=" + encodeURIComponent(sessionId), { cache: "no-store" });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      status.textContent = data.error || "The payment could not be confirmed. Keep your Stripe receipt.";
      return;
    }
    status.textContent = "Payment confirmed. Download the PDF files below.";
    list.innerHTML = "";
    data.files.forEach((file) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = file.url;
      link.textContent = "Download " + file.title;
      item.appendChild(link);
      list.appendChild(item);
    });
  } catch (err) {
    status.textContent = "The download host is not available on this page. Keep your Stripe receipt.";
  }
}

loadDownloads();
