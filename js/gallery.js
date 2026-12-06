/* ============================================================
   gallery.js — image viewer for the Gallery page
   Functions: openImage(), closeImage()
   Event: click on a photo opens it in a larger view,
   the ✕ button or the dark background closes it, ESC also works.
   ============================================================ */

/* Show the clicked photo inside the lightbox */
function openImage(src, caption) {
  var box = document.getElementById("lightbox");
  if (!box) return;
  var img = document.getElementById("lightboxImg");
  var cap = document.getElementById("lightboxCaption");
  img.src = src;
  img.alt = caption || "Gallery image";
  cap.textContent = caption || "";
  box.classList.add("open");
  document.body.style.overflow = "hidden";
}

/* Hide the lightbox */
function closeImage() {
  var box = document.getElementById("lightbox");
  if (!box) return;
  box.classList.remove("open");
  document.body.style.overflow = "";
}

document.addEventListener("DOMContentLoaded", function () {
  var items = document.querySelectorAll(".gallery-item");
  for (var i = 0; i < items.length; i++) {
    (function (item) {
      item.addEventListener("click", function () {
        var img = item.querySelector("img");
        var cap = item.querySelector("figcaption");
        openImage(img.getAttribute("src"), cap ? cap.textContent.trim() : img.alt);
      });
    })(items[i]);
  }

  var closeBtn = document.getElementById("lightboxClose");
  if (closeBtn) closeBtn.addEventListener("click", closeImage);

  var box = document.getElementById("lightbox");
  if (box) {
    box.addEventListener("click", function (event) {
      if (event.target === box) closeImage();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeImage();
      var modal = document.getElementById("applyModal");
      if (modal) modal.classList.remove("open");
    }
  });
});
