function sitePrefix() {
  return window.location.pathname.includes("/plans/") ? "../" : "";
}

async function loadLinks() {
  const res = await fetch(sitePrefix() + "payment-links.json", { cache: "no-store" });
  if (!res.ok) return {};
  return res.json();
}

function setBuyState(links) {
  const ready = Object.values(links).some((url) => url);
  document.querySelectorAll("[data-buy]").forEach((el) => {
    const key = el.getAttribute("data-buy");
    const url = links[key];
    if (url) {
      el.setAttribute("href", url);
      el.textContent = el.getAttribute("data-label") || "Buy with Stripe";
    } else {
      el.setAttribute("href", sitePrefix() + "checkout.html");
      el.textContent = "Checkout opens after Stripe is connected";
    }
  });
  const banner = document.getElementById("stripe-banner");
  if (banner) banner.hidden = ready;
}

loadLinks().then(setBuyState).catch(() => setBuyState({}));
