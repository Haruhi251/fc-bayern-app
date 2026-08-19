document.addEventListener("DOMContentLoaded", () => {
  // ===== 页面路由 =====
  const startBtn = document.getElementById("enter-btn");
  const titlePage = document.getElementById("title-page");
  const selectPage = document.getElementById("select-page");
  const navButtons = document.querySelectorAll(".nav-btn, .back-btn");

  startBtn.addEventListener("click", () => {
    titlePage.classList.add("hidden");
    selectPage.classList.remove("hidden");
  });

  navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const currentPage = btn.closest("section");
      const targetId = btn.getAttribute("data-target");
      const targetPage = document.getElementById(targetId);
      
      currentPage.classList.add("hidden");
      targetPage.classList.remove("hidden");
      
      if (currentPage.id === "history-page") {
        document.getElementById("tv-container").classList.remove("zoomed");
        clearInterval(typeWriterTimer);
        document.getElementById("tv-text-display").textContent = ""; 
      }
      if(targetId === "honors-page") updateHonorCard();
    });
  });

  // ===== 🧭 导航页：强化拼贴风的视差效果 =====
  const selectDeco = document.querySelector(".select-decoration");
  const digitalFrame = document.querySelector(".select-digital-frame");
  const trafficLight = document.querySelector(".select-traffic");
  const ripGraphic = document.querySelector(".select-graphics-rip");
  
  selectPage.addEventListener("mousemove", (e) => {
    const x = (window.innerWidth / 2 - e.pageX) / 30;
    const y = (window.innerHeight / 2 - e.pageY) / 30;
    
    selectDeco.style.transform = `translate(${x}px, ${y}px)`;
    if(digitalFrame) digitalFrame.style.transform = `translate(${x*1.1}px, ${y*1.1}px)`;
    
    trafficLight.style.transform = `translate(${-x*1.5}px, ${-y*0.5}px) rotate(${-8 + x/10}deg)`;
    ripGraphic.style.transform = `translate(${x*0.8}px, ${y*0.8}px) rotate(${5 - x/20}deg)`;
  });
  selectPage.addEventListener("mouseleave", () => {
    selectDeco.style.transform = `translate(0px, 0px)`;
    if(digitalFrame) digitalFrame.style.transform = `translate(0px, 0px)`;
    trafficLight.style.transform = `translate(0px, 0px) rotate(-8deg)`;
    ripGraphic.style.transform = `translate(0px, 0px) rotate(5deg)`;
  });

  // ===== 📺 历史页：电视机特效 =====
  const tvContainer = document.getElementById("tv-container");
  const tvTextDisplay = document.getElementById("tv-text-display");
  const storyBlocks = document.querySelectorAll("#story-data .story-block");
  let currentStoryIndex = 0;
  let isHistoryJa = false;
  let typeWriterTimer;

  tvContainer.addEventListener("click", function(e) {
    if(e.target.tagName === 'BUTTON') return; 
    if (!this.classList.contains("zoomed")) {
      this.classList.add("zoomed");
      setTimeout(() => {
        typeWriterEffect(storyBlocks[currentStoryIndex]);
      }, 1300); 
    }
  });

  function typeWriterEffect(block) {
    clearInterval(typeWriterTimer);
    tvTextDisplay.textContent = "";
    const text = isHistoryJa ? block.getAttribute("data-ja") : block.getAttribute("data-en");
    
    if (isHistoryJa) tvTextDisplay.classList.add("lang-ja");
    else tvTextDisplay.classList.remove("lang-ja");

    let i = 0;
    typeWriterTimer = setInterval(() => {
      tvTextDisplay.textContent += text.charAt(i);
      i++;
      if (i >= text.length) clearInterval(typeWriterTimer);
      const container = document.querySelector('.tv-text-container');
      container.scrollTop = container.scrollHeight;
    }, 25);
  }

  document.querySelector("#history-page .translate-btn").addEventListener("click", () => {
    isHistoryJa = !isHistoryJa;
    typeWriterEffect(storyBlocks[currentStoryIndex]);
  });
  
  // 加入Glitch故障动画
  document.getElementById("next-btn").addEventListener("click", () => {
    const tvScreen = document.querySelector(".tv-screen-content");
    tvScreen.classList.add("tv-glitch");
    setTimeout(() => tvScreen.classList.remove("tv-glitch"), 150);

    currentStoryIndex = (currentStoryIndex + 1) % storyBlocks.length;
    typeWriterEffect(storyBlocks[currentStoryIndex]);
  });

  // ===== ⚖️ 荣誉页：巨型机械表盘 =====
  const honorsData = [
    { name: "Bundesliga", nameJa: "ブンデスリーガ", count: 34, angle: -50 },
    { name: "DFB-Pokal", nameJa: "DFBポカール", count: 20, angle: -25 },
    { name: "Champions League", nameJa: "UEFA CL", count: 6, angle: 0 },
    { name: "UEFA Super Cup", nameJa: "UEFAスーパーカップ", count: 2, angle: 25 },
    { name: "Club World Cup", nameJa: "クラブワールドカップ", count: 2, angle: 50 }
  ];
  let honorIndex = 0;
  let honorsIsJapanese = false;
  const honorNameEl = document.getElementById("honor-name");
  const honorCountEl = document.getElementById("honor-count");
  const scaleNeedle = document.getElementById("scale-needle");

  function updateHonorCard() {
    const current = honorsData[honorIndex];
    scaleNeedle.style.transform = `rotate(${current.angle}deg)`;
    
    honorCountEl.style.opacity = 0;
    honorNameEl.style.opacity = 0;
    setTimeout(() => {
      honorCountEl.textContent = current.count;
      if (honorsIsJapanese) {
        honorNameEl.textContent = current.nameJa;
        honorNameEl.classList.add("lang-ja");
      } else {
        honorNameEl.textContent = current.name;
        honorNameEl.classList.remove("lang-ja");
      }
      honorCountEl.style.opacity = 1;
      honorNameEl.style.opacity = 1;
      honorCountEl.style.transition = "opacity 0.3s";
      honorNameEl.style.transition = "opacity 0.3s";
    }, 300); 
  }

  document.getElementById("next-honor-btn").addEventListener("click", () => {
    honorIndex = (honorIndex + 1) % honorsData.length;
    updateHonorCard();
  });
  document.getElementById("prev-honor-btn").addEventListener("click", () => {
    honorIndex = (honorIndex - 1 + honorsData.length) % honorsData.length;
    updateHonorCard();
  });
  document.getElementById("honors-translate-btn").addEventListener("click", () => {
    honorsIsJapanese = !honorsIsJapanese;
    updateHonorCard();
  });

  // ===== 🪟 球员页：精细拖拽处理 =====
  const slider = document.getElementById("players-slider");
  let isDown = false;
  let startX;
  let scrollLeft;

  slider.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });
  slider.addEventListener('mouseleave', () => { isDown = false; });
  slider.addEventListener('mouseup', () => { isDown = false; });
  slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5; 
    slider.scrollLeft = scrollLeft - walk;
  });

  const playersTranslateBtn = document.getElementById("players-translate-btn");
  let playersIsJa = false;
  playersTranslateBtn.addEventListener("click", () => {
    playersIsJa = !playersIsJa;
    document.querySelectorAll(".players-card .detail-text").forEach(detail => {
      if (playersIsJa) {
        detail.textContent = detail.getAttribute("data-ja");
        detail.classList.add("lang-ja");
      } else {
        detail.textContent = detail.getAttribute("data-en");
        detail.classList.remove("lang-ja");
      }
    });
  });

  // ===== 🏟️ 体育场页翻译 =====
  const stadiumTranslateBtn = document.getElementById("stadium-translate-btn");
  let stadiumIsJa = false;
  stadiumTranslateBtn.addEventListener("click", () => {
    stadiumIsJa = !stadiumIsJa;
    document.querySelectorAll("#stadium-page [data-en]").forEach(el => {
      if (stadiumIsJa) {
        el.textContent = el.getAttribute("data-ja");
        el.classList.add("lang-ja");
      } else {
        el.textContent = el.getAttribute("data-en");
        el.classList.remove("lang-ja");
      }
    });
  });
});