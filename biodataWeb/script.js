let songs = [
    {
        name: "Cost of Living - 808BANON",
        img: "song/banon.jpg",
        audio: "song/costofliving.mp3"
    },
    {
        name: "Loose Control - Vahtang",
        img: "song/vahtang.jpg",
        audio: "song/loosecontrol.mp3"
    },
    {
        name: "Lonely Together (feat. Rita Ora) - Avicii",
        img: "song/avicii.jpg",
        audio: "song/lonelytogether.mp3"
    }
];


let audioWrap = document.getElementById("audioWrap");
let songImg = document.getElementById("songImg");
let title = document.getElementById("title");
let progress = document.getElementById("progress");
let progressBar = document.getElementById("progress-bar");
let bar = document.getElementById("bar");
let prev = document.getElementById("prevBtn");
let play = document.getElementById("playBtn");
let next = document.getElementById("next");
let audio = document.getElementById("mainSong");
let currentTimeEl = document.getElementById("current-time"); 
let totalDurationEl = document.getElementById("total-duration"); 
let index = 1;

//audio
function loadData(indexValue) {
    title.innerHTML = songs[indexValue - 1].name;
    songImg.src = songs[indexValue - 1].img;
    audio.src = songs[indexValue - 1].audio;
}

function playSong() {
    audioWrap.classList.add("paused");
    play.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#333"><path d="M556.17-185.41v-589.18h182v589.18h-182Zm-334.34 0v-589.18h182v589.18h-182Z"/></svg>';
    songImg.setAttribute("style", "animation-name: spin;");
    audio.play();
}

function pauseSong() {
    audioWrap.classList.remove("paused");
    play.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#333"><path d="M311.87-185.41v-589.18L775.07-480l-463.2 294.59Z"/></svg>';
    songImg.removeAttribute("style", "animation-name: spin;");
    audio.pause();
}

function nextSong() {
    index++;
    if (index > songs.length) {
        index = 1;
    }
    loadData(index);
    playSong();
}

function prevSong() {
    index--;
    if (index <= 0) {
        index = songs.length;
    }
    loadData(index);
    playSong();
}

window.addEventListener("load", () => {
    loadData(index);
});

next.addEventListener("click", nextSong);
prev.addEventListener("click", prevSong);

play.addEventListener("click", () => {
    const isMusicPlaying = audioWrap.classList.contains("paused");
    if (isMusicPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

audio.addEventListener("timeupdate", (e) => {
    const currentAudioTime = e.target.currentTime;
    const duration = e.target.duration;
    
    if (duration) {
        let barWidth = (currentAudioTime / duration) * 100;
        progressBar.style.width = barWidth + "%";
    }

    let currentMinutes = Math.floor(currentAudioTime / 60);
    let currentSeconds = Math.floor(currentAudioTime % 60);
    if (currentSeconds < 10) {
        currentSeconds = "0" + currentSeconds;
    }
    currentTimeEl.innerHTML = currentMinutes + ":" + currentSeconds;
});

audio.addEventListener("loadedmetadata", () => {
    let audioDuration = audio.duration;
    let finalMinutes = Math.floor(audioDuration / 60);
    let finalSeconds = Math.floor(audioDuration % 60);
    if (finalSeconds < 10) {
        finalSeconds = "0" + finalSeconds;
    }
    totalDurationEl.innerHTML = finalMinutes + ":" + finalSeconds;
});

progress.addEventListener("click", (e) => {
    let progressValue = progress.clientWidth;
    let clickedOffsetX = e.offsetX;
    let musicDuration = audio.duration;
    audio.currentTime = (clickedOffsetX / progressValue) * musicDuration;
});

audio.addEventListener("ended", nextSong);

//geoloc
function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition);
  } else {
    document.getElementById("lokasi").innerText = "Browser tidak mendukung Geolocation.";
  }
}
function showPosition(position) {
  document.getElementById("lokasi").innerText = "Latitude: " + position.coords.latitude + ", Longitude: " + position.coords.longitude;
}

// local storage
let nama = prompt("Masukkan nama Anda:", "");
simpanData();
function simpanData() {
  localStorage.setItem("nama", nama);
  
  tampilkanData();
}

function tampilkanData() {
  let nama  = localStorage.getItem("nama");

  if (nama !== null && nama !== "") {
    document.getElementById("label").innerHTML = nama;
  } else {
    document.getElementById("label").innerHTML = "Dunia";
  }
}