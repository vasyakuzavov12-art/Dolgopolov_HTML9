"use strict";

const drums = document.querySelectorAll(".drum");
const volume = document.getElementById("volume");
const statusLine = document.getElementById("status");
const keys = {};

volume.addEventListener("input", () => {
  document.getElementById("level").textContent = volume.value + "%";
});

for (let i = 0; i < drums.length; i++) {
  const button = drums[i];
  const letter = button.querySelector("kbd").textContent;
  const sound = new Audio("sounds/" + button.dataset.sound + ".mp3");
  sound.preload = "auto";
  let timer;

  function play() {
    // Копия позволяет предыдущему удару прозвучать до конца.
    const hit = sound.cloneNode();
    hit.volume = volume.value / 100;
    statusLine.textContent = "";
    hit.play().catch(() => {
      statusLine.textContent = "Не удалось воспроизвести звук. Попробуйте ещё раз.";
    });
    button.classList.add("pressed");
    clearTimeout(timer);
    timer = setTimeout(() => button.classList.remove("pressed"), 140);
  }

  button.addEventListener("click", play);
  keys["Key" + letter] = play;
}

document.addEventListener("keydown", event => {
  if (event.ctrlKey || event.altKey || event.metaKey || event.repeat) return;
  if (keys[event.code]) keys[event.code]();
});
