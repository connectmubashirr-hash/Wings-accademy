// Wings Academy — shared image configuration
// The publishable key is safe to expose in the browser. Access is controlled
// by Supabase Row Level Security + Storage policies (see supabase-setup.sql).
window.WINGS_SUPABASE = {
  url: "https://ydpekajldvzffkoostqr.supabase.co",
  publishableKey: "sb_publishable_mhEbiqjXr3QitwtnvMeO0w_dqdDYsFD",
  bucket: "site-images",
  table: "site_images"
};

// Every editable image on the site. `selector` finds the image element(s) on
// index.html / staff.html, `fallback` is the current image in the repo, and
// `background: true` means the image is a CSS background instead of an <img>.
window.WINGS_IMAGE_SLOTS = [
  { key: "logo", group: "General", label: "Logo", selector: ".brand img, .f-logo", fallback: "img/logo.png" },

  { key: "hero-bg", group: "Home / Hero", label: "Hero background photo", selector: "#home", fallback: "img/class-3.jpg", background: true, backgroundCss: "linear-gradient(105deg,rgba(11,27,53,.96) 0%,rgba(18,40,74,.88) 45%,rgba(18,40,74,.45) 100%),url(%URL%) center/cover" },
  { key: "hero-poster", group: "Home / Hero", label: "Hero poster (right side)", selector: ".hero-poster img", fallback: "img/poster-leading-institute.jpg" },

  { key: "about-main", group: "About", label: "About — main team photo", selector: "#about img.main", fallback: "img/team.jpg" },
  { key: "about-thumb-1", group: "About", label: "About — small photo 1", selector: "#about .thumbs img:nth-child(1)", fallback: "img/class-4.jpg" },
  { key: "about-thumb-2", group: "About", label: "About — small photo 2", selector: "#about .thumbs img:nth-child(2)", fallback: "img/class-3.jpg" },

  { key: "result-overview", group: "Results posters", label: "Results overview poster", selector: "#results .poster-row img:nth-child(1)", fallback: "img/result-overview-2026.jpg" },
  { key: "result-10th-federal", group: "Results posters", label: "10th Federal result poster", selector: "#results .poster-row img:nth-child(2)", fallback: "img/result-10th-federal.jpg" },
  { key: "result-9th-federal", group: "Results posters", label: "9th Federal result poster", selector: "#results .poster-row img:nth-child(3)", fallback: "img/result-9th-federal.jpg" },
  { key: "result-1st-year-fbise", group: "Results posters", label: "1st Year FBISE result poster", selector: "#results .poster-row img:nth-child(4)", fallback: "img/result-1st-year-fbise.jpg" },
  { key: "result-10th-punjab", group: "Results posters", label: "10th Punjab result poster", selector: "#results .poster-row img:nth-child(5)", fallback: "img/result-10th-punjab.jpg" },
  { key: "result-9th-punjab", group: "Results posters", label: "9th Punjab result poster", selector: "#results .poster-row img:nth-child(6)", fallback: "img/result-9th-punjab.jpg" },

  { key: "tests-poster-1", group: "Test session", label: "Test poster 1 (Send Up)", selector: "#tests .posters img:nth-child(1)", fallback: "img/poster-sendup.jpg" },
  { key: "tests-poster-2", group: "Test session", label: "Test poster 2 (9th & 10th)", selector: "#tests .posters img:nth-child(2)", fallback: "img/poster-9-10.jpg" },

  { key: "gallery-1", group: "Gallery", label: "Gallery photo 1 (big)", selector: "#gallery .gallery-grid .g:nth-child(1) img", fallback: "img/class-3.jpg" },
  { key: "gallery-2", group: "Gallery", label: "Gallery photo 2 (admissions poster)", selector: "#gallery .gallery-grid .g:nth-child(2) img", fallback: "img/poster-admissions.jpg" },
  { key: "gallery-3", group: "Gallery", label: "Gallery photo 3", selector: "#gallery .gallery-grid .g:nth-child(3) img", fallback: "img/class-1.jpg" },
  { key: "gallery-4", group: "Gallery", label: "Gallery photo 4", selector: "#gallery .gallery-grid .g:nth-child(4) img", fallback: "img/class-2.jpg" },
  { key: "gallery-5", group: "Gallery", label: "Gallery photo 5 (test plan poster)", selector: "#gallery .gallery-grid .g:nth-child(5) img", fallback: "img/poster-test-plan.jpg" },
  { key: "gallery-6", group: "Gallery", label: "Gallery photo 6", selector: "#gallery .gallery-grid .g:nth-child(6) img", fallback: "img/class-4.jpg" },
  { key: "gallery-7", group: "Gallery", label: "Gallery photo 7 (September poster)", selector: "#gallery .gallery-grid .g:nth-child(7) img", fallback: "img/poster-september.jpg" },
  { key: "gallery-8", group: "Gallery", label: "Gallery photo 8", selector: "#gallery .gallery-grid .g:nth-child(8) img", fallback: "img/class-5.jpg" },

  { key: "contact-bg", group: "Contact", label: "Contact section background", selector: "#contact .map", fallback: "img/class-1.jpg", background: true, backgroundCss: "linear-gradient(rgba(11,27,53,.82),rgba(11,27,53,.82)),url(%URL%) center/cover" },

  { key: "staff-team", group: "Staff page", label: "Staff page team photo", selector: "#staff .g img", fallback: "img/team.jpg" }
];
