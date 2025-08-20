// manifest.js
const manifest = {
  name: "My Static Web App",
  short_name: "StaticApp",
  description: "A simple static web application",
  start_url: "../index.html",
  display: "standalone",
  background_color: "#ffffff",
  theme_color: "#0d6efd",
  icons: [
    {
      src: "/icons/icon-192.png",
      sizes: "192x192",
      type: "image/png"
    },
    {
      src: "/icons/icon-512.png",
      sizes: "512x512",
      type: "image/png"
    }
  ]
};

// Expose manifest as JSON
self.addEventListener("fetch", (event) => {
  if (event.request.url.endsWith("manifest.webmanifest")) {
    event.respondWith(
      new Response(JSON.stringify(manifest), {
        headers: { "Content-Type": "application/manifest+json" }
      })
    );
  }
});
