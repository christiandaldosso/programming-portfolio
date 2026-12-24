const photos = [
  { src: "assets/images/oldfarm1.jpeg", alt: "Farm photograph 1" },
  { src: "assets/images/oldfarm2.jpeg", alt: "Farm photograph 2" },
  { src: "assets/images/oldfarm3.jpeg", alt: "Farm photograph 3" }
];

let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const image = document.getElementById("gallery-image");
  const caption = document.getElementById("gallery-caption");
  image.src = photos[currentPhoto].src;
  image.alt = photos[currentPhoto].alt;
  caption.textContent = `Photo ${currentPhoto + 1} of ${photos.length}`;
}

document.getElementById("previous-slide")?.addEventListener("click", () => {
  showPhoto(currentPhoto - 1);
});

document.getElementById("next-slide")?.addEventListener("click", () => {
  showPhoto(currentPhoto + 1);
});
