// Telegram Mini App SDK
const tg = window.Telegram?.WebApp;

if (tg) {
  tg.ready();
  tg.expand();
  if (tg.setHeaderColor) tg.setHeaderColor("#050816");
  if (tg.setBackgroundColor) tg.setBackgroundColor("#050816");
}

function haptic(type = "light") {
  try {
    tg?.HapticFeedback?.impactOccurred(type);
  } catch (_) {}
}

function openExternal(url) {
  haptic("medium");
  if (!url) return;
  if (tg) {
    if (url.startsWith("https://t.me/")) {
      tg.openTelegramLink(url);
    } else {
      tg.openLink(url);
    }
  } else {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

// ============================================================================
// 1. UI MA'LUMOTLARINI CHIZISH (config.js dan)
// ============================================================================
function renderPortfolio() {
  const { profile, projects, education, votingService } = PORTFOLIO_CONFIG;

  // Profil
  document.getElementById("profile-name").textContent = profile.name;
  document.getElementById("profile-role").textContent = profile.role;
  document.getElementById("profile-badge").textContent = profile.badge;
  document.getElementById("profile-bio").textContent = profile.bio;

  const avatarEl = document.getElementById("profile-avatar");
  if (profile.avatarUrl) {
    avatarEl.innerHTML = `<img src="${profile.avatarUrl}" alt="${profile.name}" />`;
  } else {
    avatarEl.textContent = profile.avatarText;
  }

  document.getElementById("btn-open-channel").onclick = () => {
    openExternal(profile.portfolioChannelUrl);
  };

  document.getElementById("btn-contact-me").onclick = () => {
    const msg = encodeURIComponent("Assalomu alaykum! Portfolyongiz orqali yozayotgandim.");
    openExternal(`https://t.me/${profile.telegramUsername}?text=${msg}`);
  };

  // 5 ta Loyiha
  const projectsList = document.getElementById("projects-list");
  projectsList.innerHTML = projects
    .map(
      (proj, idx) => `
      <article class="project-card glass-3d" data-tilt>
        <div class="project-thumb-wrap">
          <img src="${proj.image}" alt="${proj.title}" loading="lazy" />
          <span class="project-num">#0${idx + 1}</span>
        </div>
        <div class="project-body">
          <h3>${proj.title}</h3>
          <p>${proj.description}</p>
          <div class="tag-row">
            ${proj.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("")}
          </div>
          <div class="hero-actions" style="margin-top: 0;">
            <button class="btn-primary-3d" onclick="openExternal('${proj.url}')">
              <span>${proj.btnLabel || "🚀 Ochish"}</span>
            </button>
            ${
              proj.postUrl
                ? `<button class="btn-glass-3d" onclick="openExternal('${proj.postUrl}')"><span>📖 Batafsil</span></button>`
                : ""
            }
          </div>
        </div>
      </article>
    `
    )
    .join("");

  // Ta'lim & Kanallar
  const eduList = document.getElementById("education-list");
  eduList.innerHTML = education
    .map(
      (item) => `
      <article class="edu-card glass-3d" data-tilt>
        <div class="edu-head">
          <div class="edu-icon" style="box-shadow: 0 0 20px ${item.accent}33;">
            ${item.icon}
          </div>
          <div>
            <h3>${item.title}</h3>
            <p>${item.subtitle}</p>
          </div>
        </div>
        <button class="btn-glass-3d full-width" onclick="openExternal('${item.url}')">
          <span>${item.buttonText} ↗</span>
        </button>
      </article>
    `
    )
    .join("");

  // Ovoz yig'ish xizmati
  document.getElementById("voting-title").textContent = votingService.title;
  document.getElementById("voting-desc").textContent = votingService.description;
  document.getElementById("voting-rule-title").textContent = votingService.ruleTitle;
  document.getElementById("voting-rule-text").textContent = votingService.ruleText;

  let selectedCategory = votingService.categories[0];
  let selectedCount = "50";

  const catWrap = document.getElementById("voting-categories");
  catWrap.innerHTML = votingService.categories
    .map(
      (cat, i) => `
      <button type="button" class="choice-pill ${i === 0 ? "active" : ""}" data-cat="${cat}">
        ${cat}
      </button>
    `
    )
    .join("");

  catWrap.querySelectorAll(".choice-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      haptic("light");
      catWrap.querySelectorAll(".choice-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCategory = btn.dataset.cat;
    });
  });

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      haptic("light");
      document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCount = btn.dataset.count;
    });
  });

  document.getElementById("btn-order-vote").onclick = () => {
    const text = encodeURIComponent(
      `Assalomu alaykum! Halol ovoz yig'ish xizmati bo'yicha buyurtma bermoqchi edim.\n` +
      `📌 Yo'nalish: ${selectedCategory}\n` +
      `🗳 Ovoz soni: ${selectedCount} ta`
    );
    openExternal(`https://t.me/${profile.telegramUsername}?text=${text}`);
  };

  document.getElementById("btn-vote-results").onclick = () => {
    openExternal(votingService.resultsChannelUrl);
  };
}

// ============================================================================
// 2. TABLAR VA 3D TILT EFFEKTI
// ============================================================================
function initTabs() {
  const dockItems = document.querySelectorAll(".dock-item");
  const panels = document.querySelectorAll(".tab-panel");

  dockItems.forEach((item) => {
    item.addEventListener("click", () => {
      haptic("light");
      const targetId = item.dataset.target;

      dockItems.forEach((d) => d.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));

      item.classList.add("active");
      document.getElementById(targetId).classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

function initTiltCards() {
  const cards = document.querySelectorAll("[data-tilt]");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 10;
      const rotateX = ((y / rect.height) - 0.5) * -10;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
  });
}

// ============================================================================
// 3. THREE.JS INTERAKTIV 3D FON
// ============================================================================
function init3DBackground() {
  if (typeof THREE === "undefined") return;

  const canvas = document.getElementById("bg-canvas");
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 16;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Yorug'lik
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0x38bdf8, 2.5, 40);
  pointLight1.position.set(8, 8, 10);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0xc084fc, 2.5, 40);
  pointLight2.position.set(-8, -6, 8);
  scene.add(pointLight2);

  // Suzuvchi 3D Kristallar
  const group = new THREE.Group();
  scene.add(group);

  const crystal1 = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.6, 0),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.28
    })
  );
  crystal1.position.set(5, 4, -4);
  group.add(crystal1);

  const crystal2 = new THREE.Mesh(
    new THREE.OctahedronGeometry(2.1, 0),
    new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    })
  );
  crystal2.position.set(-5.5, -3.5, -2);
  group.add(crystal2);

  const torus = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.5, 0.4, 80, 12),
    new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      wireframe: true,
      transparent: true,
      opacity: 0.16
    })
  );
  torus.position.set(0, -6, -6);
  group.add(torus);

  // Yulduzli 3D zarrachalar
  const starCount = 260;
  const positions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 42;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xbae6fd,
    size: 0.09,
    transparent: true,
    opacity: 0.75
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Sichqoncha va barmoq harakatiga 3D javob
  let targetX = 0;
  let targetY = 0;

  window.addEventListener("pointermove", (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2.2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2.2;
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate() {
    requestAnimationFrame(animate);

    crystal1.rotation.x += 0.004;
    crystal1.rotation.y += 0.006;

    crystal2.rotation.x -= 0.005;
    crystal2.rotation.y += 0.004;

    torus.rotation.y += 0.005;
    torus.rotation.z += 0.003;

    stars.rotation.y += 0.0008;

    camera.position.x += (targetX - camera.position.x) * 0.04;
    camera.position.y += (-targetY - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  animate();
}

// Ishga tushirish
renderPortfolio();
initTabs();
initTiltCards();
init3DBackground();
