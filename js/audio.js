console.log("StarX Audio Loaded");

window.speak = function(text) {
  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "id-ID";
  speech.rate = 0.9;
  speech.pitch = 0.8;

  window.speechSynthesis.speak(speech);
};
