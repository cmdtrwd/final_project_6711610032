const data = {
  rnb: {
    image: "../assets/images/rnb1.png",
    songs: [
      { title: "H3F", artist: "SZA" },
      { title: "Landokmai", artist: "Daniel Caesar" }
    ]
  },

  hiphop: {
    image: "../assets/images/hiphop1.png",
    songs: [
      { title: "Not A Rapper", artist: "จิตแพทย์" },
      { title: "TangBad", artist: "End of Time" }
    ]
  }
};

const params = new URLSearchParams(window.location.search);
let currentType = params.get("type") || "rnb";


const imageEl = document.getElementById("genre-image");
const songList = document.getElementById("song-list");
const tabs = document.querySelectorAll(".tab");


function render(type) {
  const current = data[type];
  if (!current) return;

  songList.innerHTML = "";

  imageEl.src = current.image;

  current.songs.forEach(song => {
    const item = document.createElement("div");
    item.className = "song-item";

    item.innerHTML = `
      <h4>${song.title}</h4>
      <p>${song.artist}</p>
    `;

    songList.appendChild(item);
  });

  // ACTIVE TAB
  tabs.forEach(tab => tab.classList.remove("active"));
  document.querySelector(`[data-type="${type}"]`)?.classList.add("active");

  // ACTIVE NAV
  document.querySelectorAll(".nav-menu a").forEach(a => a.classList.remove("active"));
  document.querySelectorAll(".mobile-menu a").forEach(a => a.classList.remove("active"));

  document.querySelectorAll(`#nav-${type}`).forEach(el => el.classList.add("active"));

  // TITLE
  document.title = type === "rnb"
    ? "R&B - Wear the Vibe"
    : "Hip Hop - Wear the Vibe";
}


tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const type = tab.dataset.type;

    // เปลี่ยน URL (สำคัญ)
    history.replaceState(null, "", `?type=${type}`);

    currentType = type;
    render(type);
  });
});

render(currentType);

