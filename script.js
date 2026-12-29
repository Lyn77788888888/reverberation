/* ===================================================
   《殘響：粒子記憶》全站共用腳本（原生 JavaScript）
   =================================================== */
const root = document.documentElement;
root.classList.add("js");

// 讀取上次選擇的觀看方式。放在最前面，換頁時畫面才不會閃一下
try {
  if (localStorage.getItem("view") === "organic") {
    root.dataset.view = "organic";
  }
} catch (error) {
  // 瀏覽器不允許儲存時，維持預設的白底
}

// 等 HTML 載入完成，才開始選取頁面上的元素
document.addEventListener("DOMContentLoaded", () => {

  // ---------- 1. 切換觀看：白底 / 寫實 ----------
  const viewButtons = document.querySelectorAll(".view-switch");

  function updateViewButtons() {
    const isOrganic = root.dataset.view === "organic";
    viewButtons.forEach((button) => {
      button.textContent = isOrganic ? "換成白底觀看" : "換成寫實觀看";
    });
  }

  viewButtons.forEach((button) => {
    button.addEventListener("click", () => {
      root.dataset.view = root.dataset.view === "organic" ? "digital" : "organic";
      updateViewButtons();
      try {
        localStorage.setItem("view", root.dataset.view);
      } catch (error) {
        // 無法儲存時，只影響下一頁是否記得選擇
      }
    });
  });

  updateViewButtons();

  // ---------- 2. 手機版漢堡選單 ----------
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.textContent = isOpen ? "✕" : "☰";
      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.setAttribute("aria-label", isOpen ? "關閉選單" : "開啟選單");
    });
  }

  // ---------- 3. 回到頂端 ----------
  const toTop = document.getElementById("toTop");

  if (toTop) {
    window.addEventListener("scroll", () => {
      toTop.classList.toggle("show", window.scrollY > 600);
    });
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0 });
    });
  }

  // ---------- 4. 首頁培養皿計時器 ----------
  // 每個計時器依 data-speed 前進；滑鼠停在 C 上時變成 12 倍速
  const timers = document.querySelectorAll(".dish-time");

  if (timers.length > 0) {
    const seconds = Array.from(timers, () => 0);
    const dishC = document.querySelector(".dish-c");

    if (dishC) {
      const timerC = dishC.querySelector(".dish-time");
      dishC.addEventListener("mouseenter", () => { timerC.dataset.speed = 12; });
      dishC.addEventListener("mouseleave", () => { timerC.dataset.speed = 1; });
    }

    setInterval(() => {
      timers.forEach((timer, index) => {
        seconds[index] += 0.25 * Number(timer.dataset.speed);
        const total = Math.floor(seconds[index]);
        const mm = String(Math.floor(total / 60)).padStart(2, "0");
        const ss = String(total % 60).padStart(2, "0");
        timer.textContent = `T+ ${mm}:${ss}`;
      });
    }, 250);
  }

  // ---------- 5. 互動體驗：依培養皿篩選 ----------
  const filterButtons = document.querySelectorAll(".filter-btn");
  const reactions = document.querySelectorAll(".reaction");

  if (filterButtons.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const category = button.dataset.filter;

        filterButtons.forEach((other) => {
          other.classList.toggle("active", other === button);
          other.setAttribute("aria-pressed", other === button);
        });

        reactions.forEach((card) => {
          const match = category === "all" || card.dataset.category === category;
          card.style.display = match ? "" : "none";
        });
      });
    });
  }

  // ---------- 6. 常見問題：點擊展開 / 收合 ----------
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach((question) => {
    question.addEventListener("click", () => {
      const isOpen = question.closest(".faq-item").classList.toggle("open");
      question.setAttribute("aria-expanded", isOpen);
    });
  });

  // ---------- 7. 點擊圖片放大 ----------
  const zoomButtons = document.querySelectorAll(".zoom");

  if (zoomButtons.length > 0) {
    const lightbox = document.createElement("dialog");
    lightbox.className = "lightbox";
    lightbox.setAttribute("aria-label", "圖片放大檢視");
    lightbox.innerHTML = '<img src="" alt=""><button type="button">關閉</button>';
    document.body.appendChild(lightbox);
    const bigImage = lightbox.querySelector("img");

    zoomButtons.forEach((button) => {
      button.addEventListener("click", () => {
        bigImage.src = button.dataset.full;
        bigImage.alt = button.querySelector("img").alt;
        lightbox.showModal();
      });
    });

    // 點「關閉」、點圖片或點旁邊都會關閉；鍵盤按 Esc 也可以
    lightbox.addEventListener("click", () => lightbox.close());
  }
});
