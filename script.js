function toggleGoblinMode() {
  const body = document.body;
  const button = document.getElementById('hero-villain-btn');
  const img = document.getElementById('spiderman-img');
  const spidermanP = document.getElementById('spiderman-p');
  const goblinP = document.getElementById('goblin-p');
  const spidermanHeader = document.getElementById('spiderman-header');
  const goblinHeader = document.getElementById('goblin-header');
  const thwipAudio = document.getElementById('thwipAudio');
  const goblinAudio = document.getElementById('goblinlaugh');
  body.classList.toggle('switch-mode');

  if (body.classList.contains('switch-mode')) {
  button.textContent = "Embrace the Hero Within";
  img.src = "images/goblin_pic.jpg";
  spidermanP.hidden = true;
  goblinP.hidden = false;
  spidermanHeader.hidden = true;
  goblinHeader.hidden = false;
  goblinAudio.play();
} else {
  button.textContent = "Tired of being a hero?";
  img.src = "images/spiderman_pic.jpg";
  goblinP.hidden = true;
  spidermanP.hidden = false;
  goblinHeader.hidden = true;
  spidermanHeader.hidden = false;
  thwipAudio.play();
}
}

document.addEventListener('DOMContentLoaded', event => {
  const button = document.getElementById('hero-villain-btn');
  button.addEventListener('click', toggleGoblinMode);
});
