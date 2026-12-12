/* js.js: plain JavaScript (data and helpers). Loaded before vue.js. */
const G = [
  "linear-gradient(160deg,#d8ff1f,#2a3300)",
  "linear-gradient(160deg,#19d3f3,#06222a)",
  "linear-gradient(160deg,#ff3b2f,#2b0a07)",
  "linear-gradient(160deg,#fff,#444)",
  "linear-gradient(160deg,#b388ff,#1a0f2e)",
  "linear-gradient(160deg,#ffb020,#2e1d00)",
];
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/* Carousel cards. Image path: images/<folder>/<title-as-slug>.jpg, e.g. images/play/valorant.jpg */
const mk = (list, kind, folder) =>
  list.map((x, i) => ({
    t: x[0],
    d: x[1],
    k: kind,
    bg: G[i % 6],
    src: "images/" + folder + "/" + slug(x[0]) + ".jpg",
  }));
const DATA = {
  PLAY: mk(
    [
      ["Valorant", "Competitive tactical shooter. Peak rank: Diamond 2."],
      ["Marvel Rivals", "Hero shooter. Peak rank: Diamond 1."],
      ["Fortnite", "Peak rank: Division 10."],
      ["League of Legends", "A competitive e-sport title I play."],
      ["Genshin Impact", "A story-based game I enjoy."],
      ["Dishonored", "A story-based game I enjoy."],
    ],
    "Game",
    "play",
  ),
  LISTEN: mk(
    [
      ["Malcolm Todd", "My top artist."],
      ["potsu", "Love the instrumentals."],
      ["Rex Orange County", "I like singing most of his songs."],
      ["Wallows", "My fav band."],
      ["Grent Perez", "Fav filipino artist."],
      ["Rarin", "Used to make montages using his songs."],
    ],
    "Music",
    "listen",
  ),
  WATCH: mk(
    [
      ["The Disasterous Life of Saiki K", "My fav anime."],
      ["Real Steel", "Best childhood movie."],
      ["The Kings Avatar", "My fave e-sports show."],
      ["The Flash", "Got me into CW shows."],
      ["VGHS", "My Fav web series."],
      ["Arcane", "Love league of legends."],
    ],
    "Show",
    "watch",
  ),
};

/* Education and project switcher */
const EDU = [
  {
    k: "Current education",
    t: "Asia Pacific College",
    d: "Computer Science, specialization in Cyber Security and Forensics.",
    pic: "School photo",
    src: "images/school.jpg",
    bg: "linear-gradient(135deg,#d8ff1f,#2a3300)",
    c: "#d8ff1f",
  },
  {
    k: "Project",
    t: "GigSkarte Work App",
    d: "A mobile app that connects users with others who need help with everyday tasks and errands.",
    pic: "Project screenshot",
    src: "images/project.jpg",
    bg: "linear-gradient(135deg,#19d3f3,#06222a)",
    c: "#19d3f3",
  },
];

/* Gallery collage: tile sizes repeat in this pattern (t11 = 1x1, t12 = 1 wide 2 tall, t21 = 2 wide 1 tall, t22 = 2x2).
   The first four use the file names from your original site; the rest are images/gallery-05.jpg and up. */
const SIZES = [
  "t22",
  "t11",
  "t11",
  "t12",
  "t21",
  "t11",
  "t11",
  "t22",
  "t11",
  "t12",
  "t11",
  "t21",
];
const GALLERY_FILES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const GALLERY = SIZES.map((size, i) => ({
  n: String(i + 1).padStart(2, "0"),
  size,
  bg: G[i % 6],
  src: "images/gallery/img" + GALLERY_FILES[i] + ".jpg",
}));

/* Guestbook storage (kept in this visitor's own browser only) */
const loadBook = () => {
  try {
    return JSON.parse(localStorage.getItem("gb")) || [];
  } catch (e) {
    return [];
  }
};
const saveBook = (book) => {
  try {
    localStorage.setItem("gb", JSON.stringify(book));
  } catch (e) {}
};

const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
