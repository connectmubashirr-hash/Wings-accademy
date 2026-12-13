// Wings Academy — loads admin-uploaded images from Supabase and swaps them
// into the page. If anything fails, the original repo images stay as they are.
// Add to index.html and staff.html before </body>:
//   <script src="image-slots.js"></script>
//   <script src="site-images.js"></script>
(function () {
  var cfg = window.WINGS_SUPABASE;
  var slots = window.WINGS_IMAGE_SLOTS || [];
  if (!cfg || !slots.length) return;

  function applyImage(slot, url) {
    document.querySelectorAll(slot.selector).forEach(function (el) {
      if (slot.background) {
        el.style.background = slot.backgroundCss.replace("%URL%", url);
      } else {
        el.src = url;
      }
    });
    // Result cards have a "View result poster" button that points at the
    // old file by name — point it at the new image too.
    document.querySelectorAll(".res-card .view").forEach(function (btn) {
      if (btn.dataset.img === slot.fallback) btn.dataset.img = url;
    });
  }

  fetch(cfg.url + "/rest/v1/" + cfg.table + "?select=slot,image_url", {
    headers: { apikey: cfg.publishableKey }
  })
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (rows) {
      var bySlot = {};
      (rows || []).forEach(function (row) { bySlot[row.slot] = row.image_url; });
      slots.forEach(function (slot) {
        if (bySlot[slot.key]) applyImage(slot, bySlot[slot.key]);
      });
    })
    .catch(function () { /* keep the original images */ });
})();
