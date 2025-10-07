// gify.js
document.addEventListener("DOMContentLoaded", () => {
  console.log("Gify interactive features loaded!");

  const searchInput = document.querySelector(".search-bar input");
  const searchButton = document.querySelector(".search-bar button");
  const videos = Array.from(document.querySelectorAll(".videos video"));
  const createBtn = document.querySelector(".header-buttons button:nth-child(1)");
  const signInBtn = document.querySelector(".header-buttons button:nth-child(2)");
  const body = document.body;

  // --- 🔍 SEARCH FUNCTIONALITY ---
  function searchVideos() {
    const query = searchInput.value.toLowerCase().trim();
    let found = false;

    videos.forEach(video => {
      const name = decodeURIComponent(video.src).toLowerCase();
      if (name.includes(query)) {
        video.style.display = "block";
        found = true;
      } else {
        video.style.display = "none";
      }
    });

    if (!found && query !== "") {
      alert("No matching GIFs found!");
    }
  }

  searchButton.addEventListener("click", searchVideos);
  searchInput.addEventListener("keyup", e => {
    if (e.key === "Enter") searchVideos();
  });

  // --- 🎬 VIDEO INTERACTION ---
  videos.forEach(video => {
    // Zoom effect on hover
    video.addEventListener("mouseenter", () => {
      video.style.transform = "scale(1.05)";
      video.style.transition = "transform 0.3s ease";
      if (video.paused) video.play().catch(() => {});
    });
    video.addEventListener("mouseleave", () => {
      video.style.transform = "scale(1)";
    });

    // --- 📤 SHARE FEATURE ---
    video.addEventListener("click", async () => {
      const videoURL = video.src;

      if (navigator.share) {
        try {
          await navigator.share({
            title: "Check out this cool GIF from Gify!",
            text: "Found this awesome GIF 😄",
            url: videoURL
          });
          console.log("Shared successfully!");
        } catch (err) {
          console.warn("Share cancelled or failed:", err);
        }
      } else {
        // Fallback — copy link to clipboard
        navigator.clipboard.writeText(videoURL).then(() => {
          alert("Video link copied to clipboard! 📋");
        }).catch(() => {
          alert("Could not copy link. Try manually sharing!");
        });
      }
    });
  });

  // --- 🧱 MODAL CREATOR FUNCTION ---
  function createModal(title, contentHTML) {
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = 0;
    overlay.style.left = 0;
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.background = "rgba(0,0,0,0.6)";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.zIndex = 1000;

    const modal = document.createElement("div");
    modal.style.background = "#fff";
    modal.style.padding = "25px";
    modal.style.borderRadius = "15px";
    modal.style.textAlign = "center";
    modal.style.boxShadow = "0 0 15px rgba(0,0,0,0.3)";
    modal.innerHTML = `
      <h2>${title}</h2>
      ${contentHTML}
      <br>
      <button id="closeModal" style="
        background:#333;color:#fff;border:none;
        padding:8px 16px;border-radius:8px;cursor:pointer;
      ">Close</button>
    `;

    overlay.appendChild(modal);
    body.appendChild(overlay);

    // Close modal
    document.getElementById("closeModal").addEventListener("click", () => {
      overlay.remove();
    });
  }

  // --- 🧩 CREATE BUTTON LOGIC ---
  createBtn.addEventListener("click", () => {
    createModal("Create GIF", `
      <p>Upload or create your own GIF!</p>
      <input type="file" accept="video/mp4,image/gif" style="margin:10px;">
      <button style="padding:8px 16px;border:none;background:#5cb85c;color:white;border-radius:5px;">Upload</button>
    `);
  });

  // --- 🔐 SIGN IN BUTTON LOGIC ---
  signInBtn.addEventListener("click", () => {
    createModal("Sign In", `
      <input type="text" placeholder="Username" style="margin:5px;padding:8px;width:80%;"><br>
      <input type="password" placeholder="Password" style="margin:5px;padding:8px;width:80%;"><br>
      <button style="padding:8px 16px;border:none;background:#007BFF;color:white;border-radius:5px;">Login</button>
    `);
  });

  // --- 💥 ANIMATED TITLE EFFECT ---
  const title = document.querySelector(".video-text");
  let hue = 0;
  setInterval(() => {
    hue = (hue + 2) % 360;
    title.style.filter = `hue-rotate(${hue}deg)`;
  }, 100);
});
