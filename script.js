
const audio = document.getElementById("audioPlayer");
const playButton = document.querySelector(".play");
const pauseButton = document.querySelector(".pause");



const currentName = document.querySelector(".songName");
const currentArtist = document.querySelector(".songArtist");
const currentCover = document.querySelector(".songCover img");
const totalTime = document.querySelector(".totalTime");





//Progress Bar IDK
const progressBar = document.querySelector(".progressBar");
const progressFill = document.querySelector(".progressFill");
const progressHead = document.querySelector(".progressHead");
const currentTimeEl = document.querySelector(".currentTime");
const totalTimeEl = document.querySelector(".totalTime");

// format time helper
function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

// update total duration once metadata is loaded
audio.addEventListener("loadedmetadata", () => {
  totalTimeEl.textContent = formatTime(audio.duration);
});

// update while playing
audio.addEventListener("timeupdate", () => {
  const percent = audio.currentTime / audio.duration;
  progressFill.style.width = (percent * 100) + "%";
  progressHead.style.left = (percent * 100) + "%";
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

// seek on click
progressBar.addEventListener("click", e => {
  const rect = progressBar.getBoundingClientRect();
  const percent = (e.clientX - rect.left) / rect.width;
  audio.currentTime = percent * audio.duration;
});

// drag knob
let isDraggingProgress = false;

progressHead.addEventListener("mousedown", () => {
  isDraggingProgress = true;
});

document.addEventListener("mousemove", e => {
  if (isDraggingProgress) {
    const rect = progressBar.getBoundingClientRect();
    let percent = (e.clientX - rect.left) / rect.width;
    percent = Math.max(0, Math.min(1, percent));
    progressFill.style.width = (percent * 100) + "%";
    progressHead.style.left = (percent * 100) + "%";
    currentTimeEl.textContent = formatTime(percent * audio.duration);
  }
});

document.addEventListener("mouseup", e => {
  if (isDraggingProgress) {
    const rect = progressBar.getBoundingClientRect();
    let percent = (e.clientX - rect.left) / rect.width;
    percent = Math.max(0, Math.min(1, percent));
    audio.currentTime = percent * audio.duration;
  }
  isDraggingProgress = false;
});
//progressBar IDK


const volumeBar = document.querySelector(".volumeBar");
const volumeLevel = document.querySelector(".volumeLevel");
const volumeHead = document.querySelector(".volumeHead");

function setVolume(percent) {
  // clamp between 0–1
  percent = Math.max(0, Math.min(1, percent));

  // update bar & head
  volumeLevel.style.width = (percent * 100) + "%";
  volumeHead.style.left = (percent * 100) + "%";

  // update audio volume
  audio.volume = percent;
}

// click on bar
volumeBar.addEventListener("click", e => {
  const rect = volumeBar.getBoundingClientRect();
  const percent = (e.clientX - rect.left) / rect.width;
  setVolume(percent);
});

// drag knob
let isDragging = false;

volumeHead.addEventListener("mousedown", () => {
  isDragging = true;
});

document.addEventListener("mousemove", e => {
  if (isDragging) {
    const rect = volumeBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    setVolume(percent);
  }
});

document.addEventListener("mouseup", () => {
  isDragging = false;
});

//AUDIO IDK





function playSong() {
  audio.play();
  playButton.classList.add("pressed");
  pauseButton.classList.remove("pressed");
  pauseButton.classList.remove("hiddenButton");
  playButton.classList.add("hiddenButton");

}
function pauseSong() {
  audio.pause();
  pauseButton.classList.add("pressed");
  playButton.classList.remove("hiddenButton");
  pauseButton.classList.add("hiddenButton");
  playButton.classList.remove("pressed");
}

function showAlbum(albumButton) {
  // Hide all contentBox elements
  document.querySelectorAll('.contentBox').forEach(box => {
    box.classList.add('hidden');
  });

  // Show the selected one
  document.getElementById(albumButton).classList.remove('hidden');
}
function showPage(page){
  document.querySelectorAll('.contentBox').forEach(box => {
    box.classList.add('hidden');
  });
  document.getElementById(page).classList.remove('hidden');
}


function loadSong(song) {
  // update audio source
  audio.src = song.src;

  // update UI
  currentName.textContent = song.name;
  currentArtist.textContent = song.artist;
  currentCover.src = song.cover;
  totalTime.textContent = song.duration;

  // auto play
  playSong();
}

const durationEl = document.querySelector('.duration');
durationEl.textContent = song.duration

function playThis(element, index) {
  loadSong(songs[index]);
 document.querySelectorAll('.songStripMain').forEach(el => {
    el.classList.remove('stripActive');
  });
    element.classList.add('stripActive');



}
function activeTab(navItem){
   document.querySelectorAll('.navItem').forEach(item => {
    item.classList.remove('ActiveTab');
  });
  document.getElementById(navItem).classList.add('ActiveTab');

}
 