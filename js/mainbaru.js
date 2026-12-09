alert("STARX JAVASCRIPT AKTIF!");
console.log("StarX Animation Studio Ready");
document.addEventListener("DOMContentLoaded", function () {
  const playButton = document.getElementById("btnPlay");
  const stopButton = document.getElementById("btnStop");

  if (!playButton) {
    console.error("Tombol btnPlay tidak ditemukan");
    return;
  }

  playButton.addEventListener("click", function () {
    alert("TOMBOL PREVIEW DIKLIK!");
    const prompt = document.querySelector("textarea, input");

    if (!prompt || !prompt.value.trim()) {
      alert("Masukkan cerita horor terlebih dahulu!");
      return;
    }

    const story = window.createStory(prompt.value);
console.log("HASIL CERITA:", story);
alert("CERITA BERHASIL DIBUAT!");
    let index = 0;

    function playScene() {
      if (index >= story.scenes.length) return;

      const scene = story.scenes[index];

      alert(scene.title + "\n\n" + scene.narration);

      if (window.speak) {
        window.speak(scene.narration);
      }

      index++;
    }

    playScene();
  });

  if (stopButton) {
    stopButton.addEventListener("click", function () {
      window.speechSynthesis.cancel();
    });
  }
});
