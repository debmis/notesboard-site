// Trailer play button and screenshot lightbox. The page works without this script.

(() => {
  const player = document.querySelector(".player");
  const video = document.getElementById("trailer");
  const play = player?.querySelector(".play");
  if (video && play) {
    play.addEventListener("click", () => video.play());
    video.addEventListener("play", () => player.classList.add("playing"));
    video.addEventListener("pause", () => { if (video.ended || video.currentTime === 0) player.classList.remove("playing"); });
    video.addEventListener("ended", () => player.classList.remove("playing"));
  }

  const dialog = document.getElementById("lightbox");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const shots = [...document.querySelectorAll("#gallery .shot img")].map((img) => ({
    src: img.getAttribute("src").replace("-960.webp", ".webp"),
    caption: img.alt,
  }));
  const image = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-cap");
  let current = 0;

  const show = (index) => {
    current = (index + shots.length) % shots.length;
    image.src = shots[current].src;
    image.alt = shots[current].caption;
    caption.textContent = `${current + 1} of ${shots.length} · ${shots[current].caption}`;
  };

  document.querySelectorAll(".shot[data-index]").forEach((button) => {
    button.addEventListener("click", () => {
      show(Number(button.dataset.index));
      dialog.showModal();
    });
  });

  dialog.querySelector(".lb-close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
  dialog.querySelector(".lb-next").addEventListener("click", () => show(current + 1));
  dialog.addEventListener("click", (event) => { if (event.target === dialog || event.target.tagName === "FIGURE") dialog.close(); });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
})();
