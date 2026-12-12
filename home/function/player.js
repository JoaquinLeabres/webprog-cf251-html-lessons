/* Side music player. To use your own songs: put them in music/ and edit this list. */
const TRACKS = [
  { title: "Demo loop 1", artist: "Placeholder", src: "music/track1.mp3", cover: "images/listen/wallows.jpg", url: "" },
  { title: "Demo loop 2", artist: "Placeholder", src: "music/track2.mp3", cover: "images/listen/potsu.jpg", url: "" },
  { title: "Demo loop 3", artist: "Placeholder", src: "music/track3.mp3", cover: "images/listen/rarin.jpg", url: "" },
];

(() => {
  const $ = (id) => document.getElementById(id);
  const box = $("mp"), panel = $("mp-panel"), seek = $("mp-seek");
  const audio = new Audio();
  audio.preload = "metadata";
  let n = 0;

  const ICON = {
    play: "M8 5v14l11-7z",
    pause: "M7 5h4v14H7zM13 5h4v14h-4z",
    sound: "M3 9v6h4l5 4V5L7 9zM15 8.5a5 5 0 0 1 0 7v-2a3 3 0 0 0 0-3z",
    muted: "M3 9v6h4l5 4V5L7 9zM14.5 9.5 16 8l2.500 2.500L21 8l1.500 1.500L20 12l2.500 2.500L21 16l-2.500-2.500L16 16l-1.500-1.500L17 12z",
  };
  const icon = (id, name) => $(id).querySelector("path").setAttribute("d", ICON[name]);
  const time = (s) => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";

  const draw = () => {
    seek.value = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    $("mp-now").textContent = time(audio.currentTime);
    $("mp-len").textContent = time(audio.duration);
  };
  const load = (i, play) => {
    n = (i + TRACKS.length) % TRACKS.length;
    audio.src = TRACKS[n].src;
    const t = TRACKS[n];
    $("mp-title").textContent = t.title;
    $("mp-artist").textContent = t.artist;
    $("mp-cover").src = t.cover;
    t.url ? $("mp-link").setAttribute("href", t.url) : $("mp-link").removeAttribute("href");
    $("mp-fav").setAttribute("aria-pressed", !!t.fav);
    draw();
    if (play) audio.play().catch(() => {});
  };
  const state = () => {
    const on = !audio.paused;
    box.classList.toggle("playing", on);
    icon("mp-play", on ? "pause" : "play");
    $("mp-play").setAttribute("aria-label", on ? "Pause" : "Play");
  };

  const open = (v) => {
    box.classList.toggle("open", v);
    panel.inert = !v;
    $("mp-open").setAttribute("aria-expanded", v);
  };

  $("mp-open").onclick = () => open(!box.classList.contains("open"));
  $("mp-mute").onclick = () => {
    audio.muted = !audio.muted;
    $("mp-mute").classList.toggle("muted", audio.muted);
    $("mp-mute").setAttribute("aria-pressed", audio.muted);
    icon("mp-mute", audio.muted ? "muted" : "sound");
  };
  $("mp-fav").onclick = () => {
    TRACKS[n].fav = !TRACKS[n].fav;
    $("mp-fav").setAttribute("aria-pressed", TRACKS[n].fav);
  };
  $("mp-play").onclick = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
  $("mp-prev").onclick = () => load(n - 1, !audio.paused);
  $("mp-next").onclick = () => load(n + 1, !audio.paused);
  seek.oninput = () => { if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration; };

  audio.onplay = audio.onpause = state;
  audio.ontimeupdate = audio.onloadedmetadata = draw;
  audio.onended = () => load(n + 1, true);
  audio.onerror = () => { $("mp-title").textContent = "Song file not found"; state(); };
  addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });

  load(0, false);
})();