document.addEventListener("DOMContentLoaded", function () {
  // Array of image paths (update with your real filenames)
  const galleryImages = [
    "images/Wedding/bride.jpg",
    "images/Wedding/bride3.1.jpg",
    "images/Wedding/bride2.jpg",
    "images/Wedding/bridenGroom2.jpg",
    "images/Wedding/bridenGroom3.jpg",
    "images/Wedding/img_9984.jpg",
    "images/Wedding/weddingdance.jpg",
    "images/Wedding/bridesMaid2.jpg",
    "images/Wedding/bridesMaid1.jpg",
    "images/Portraits/IMG_0169 (1).jpg",
    "images/Portraits/GAW Fashion  (77).jpg",
    "images/Portraits/GAW Fashion  (66).jpg",
    "images/Portraits/GAW Fashion  (90).jpg",
    "images/Portraits/GAW Fashion  (339).jpg",
    "images/Portraits/IMG_2055_1.jpg",
    "images/Portraits/IMG_9696.jpg",
    "images/Portraits/PEO DAVIES (36).jpg",
    "images/Portraits/Portrait.jpg",
    "images/Landscape/ASEJIRI DAM OSUN STATE (7) copy.jpg",
    "images/Landscape/DJI_0034.jpg",
    "images/Landscape/DJI_0097.jpg",
    "images/Landscape/DJI_0328.jpg",
    "images/Landscape/OKEHO AHORO (13).JPG",
    "images/Landscape/GAW LANDSCAPE  (367).jpg",
    "images/ArchitecturalStructures/DJI_0061 (1).jpg",
    "images/ArchitecturalStructures/DJI_0176_1.jpg",
    "images/ArchitecturalStructures/org_896f08486221b0f4_1722594468000.jpg",
    "images/ArchitecturalStructures/AremoChurch.jpeg",

    // Add more...
  ];
  let currentIndex = 0;
  const carouselImage = document.getElementById("carouselImage");
  const prevBtn = document.getElementById("galleryPrev");
  const nextBtn = document.getElementById("galleryNext");

  function showImage(idx) {
    currentIndex = idx;
    carouselImage.style.opacity = 0.25;
    setTimeout(() => {
      carouselImage.src = galleryImages[currentIndex];
      carouselImage.style.opacity = 1;
    }, 150);
  }

  function nextImage() {
    let newIdx = (currentIndex + 1) % galleryImages.length;
    showImage(newIdx);
  }

  // Auto-slide logic
  let autoSlide = setInterval(nextImage, 2000); // Change 4000 to your preferred ms

  // Manual control disables auto-slide
  function stopAutoSlide() {
    if (autoSlide) {
      clearInterval(autoSlide);
      autoSlide = null;
    }
  }

  prevBtn.addEventListener("click", () => {
    stopAutoSlide();
    let newIdx =
      (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    showImage(newIdx);
  });

  nextBtn.addEventListener("click", () => {
    stopAutoSlide();
    let newIdx = (currentIndex + 1) % galleryImages.length;
    showImage(newIdx);
  });

  // Keyboard
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") {
      stopAutoSlide();
      prevBtn.click();
    }
    if (e.key === "ArrowRight") {
      stopAutoSlide();
      nextBtn.click();
    }
  });

  // Swipe
  let startX = 0;
  carouselImage.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });
  carouselImage.addEventListener("touchend", (e) => {
    let endX = e.changedTouches.clientX;
    if (endX - startX > 50) {
      stopAutoSlide();
      prevBtn.click();
    }
    if (startX - endX > 50) {
      stopAutoSlide();
      nextBtn.click();
    }
  });

  showImage(currentIndex);
});
