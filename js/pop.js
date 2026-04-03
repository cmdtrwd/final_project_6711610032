// 📦 DATA
const popData = {
  yon: {
    image: "../assets/images/pop1.png",
    songs: [
      { title: "Lingering Gloaming", artist: "Insomnia" },
      { title: "Velvet Petals", artist: "Velvet Love" }
    ]
  },

  tel: {
    image: "../assets/images/pop3.png",
    songs: [
      { title: "Melt Your Popsicle", artist: "Shibuya" },
      { title: "When You Have Nothing to Do Just Go to Sleep", artist: "Mutual Song" }
    ]
  },

  ph: {
    image: "../assets/images/pop2.png",
    songs: [
      { title: "The Greng Jai Piece", artist: "Loving And Letting Go" },
      { title: "Manchild", artist: "Sweet Hurricane" }
    ]
  }
};

// ELEMENTS
const tabs = document.querySelectorAll(".tab");
const songList = document.getElementById("song-list");
const imageEl = document.querySelector(".vibe-image img"); // 🔥 ใช้ตัวนี้แทน id

// RENDER
function render(type) {
  const current = popData[type];

  // เปลี่ยนรูป
  imageEl.src = current.image;

  // เคลียร์ก่อน
  songList.innerHTML = "";

  // ใส่เพลงใหม่
  current.songs.forEach(song => {
    const item = document.createElement("div");
    item.className = "song-item";

    item.innerHTML = `
      <h4>${song.title}</h4>
      <p>${song.artist}</p>
    `;

    songList.appendChild(item);
  });
}

// CLICK TAB
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const type = tab.dataset.type;
    render(type);
  });
});

// INIT
render("yon");