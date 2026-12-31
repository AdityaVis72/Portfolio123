const FALLBACK_PROJECTS = [
  {
    id: 1,
    title: "Revado - Reward & Referral Platform",
    category: "Full Stack",
    timeline: "Mar 2026 - May 2026",
    techStack: "Spring Boot, MySQL, Hibernate, REST APIs",
    summary: "Reward and referral management platform with wallet, transaction, and referral tracking.",
    details: "Implemented secure authentication, REST APIs, and MySQL persistence using Spring Boot and Hibernate."
  },
  {
    id: 2,
    title: "ApniShadi Clone - AI Matrimonial Platform",
    category: "AI",
    timeline: "Jan 2026 - Mar 2026",
    techStack: "Spring Boot, MySQL, Spring AI",
    summary: "AI-powered matrimonial platform with match recommendations and compatibility suggestions.",
    details: "Built profile management, secure REST APIs, optimized MySQL queries, and responsive frontend integration."
  },
  {
    id: 3,
    title: "BookMyShow Clone - Movie Ticket Booking",
    category: "Full Stack",
    timeline: "Nov 2025 - Dec 2025",
    techStack: "Spring Boot, MySQL, JPA/Hibernate",
    summary: "Movie ticket booking system with user authentication, scheduling, and seat booking.",
    details: "Designed REST APIs and optimized database operations with JPA and Hibernate."
  },
  {
    id: 4,
    title: "Desk Control - Screen-Sharing App",
    category: "Desktop",
    timeline: "2026",
    techStack: "Java, Networking, Desktop UI",
    summary: "AnyDesk-inspired desktop application for remote screen sharing and support.",
    details: "Suited for remote troubleshooting, live demonstrations, and team collaboration."
  },
  {
    id: 5,
    title: "GDrive Application - Microservices",
    category: "Microservices",
    timeline: "2026",
    techStack: "Spring Boot, Microservices, REST APIs",
    summary: "Google Drive-style application structured as independent microservices.",
    details: "Each service handles a focused responsibility so modules can be developed and maintained independently."
  }
];

let allProjects = [...FALLBACK_PROJECTS];

// Live IST Clock
function updateClock() {
  const now = new Date();
  const ist = now.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  document.getElementById("ist-clock").textContent = `IST ${ist}`;
}
updateClock();
setInterval(updateClock, 1000);

// Toast helper
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// Copy email
document.getElementById("copy-email").addEventListener("click", () => {
  navigator.clipboard.writeText(CONFIG.EMAIL)
    .then(() => showToast(`Email copied: ${CONFIG.EMAIL}`))
    .catch(() => showToast(CONFIG.EMAIL));
});

// Accordion
document.querySelectorAll(".acc-trigger").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.parentElement.classList.toggle("open");
  });
});

// Render projects
function renderProjects(list) {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = "";
  list.forEach((p, idx) => {
    const card = document.createElement("article");
    card.className = "project-card";
    const tags = (p.techStack || "").split(",").map(t => t.trim()).filter(Boolean);
    card.innerHTML = `
      <div>
        <div class="project-top">
          <span>0${idx + 1} / ${p.category}</span>
          <span>${p.timeline || ""}</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.summary || ""}</p>
      </div>
      <div class="tags">${tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
    `;
    card.addEventListener("click", () => openDrawer(p));
    grid.appendChild(card);
  });
}

// Load projects from Spring Boot backend
async function loadProjects() {
  try {
    const res = await fetch(`${CONFIG.API_BASE_URL}/projects`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        allProjects = data;
      }
    }
  } catch (err) {
    console.warn("Backend offline, using fallback resume projects.");
  }
  renderProjects(allProjects);
}

// Filters
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.category;
    if (cat === "All") {
      renderProjects(allProjects);
    } else {
      renderProjects(allProjects.filter(p => (p.category || "").toLowerCase() === cat.toLowerCase()));
    }
  });
});

// Drawer
const drawer = document.getElementById("project-drawer");
const backdrop = document.getElementById("drawer-backdrop");
function openDrawer(p) {
  document.getElementById("drawer-category").textContent = p.category || "";
  document.getElementById("drawer-title").textContent = p.title || "";
  document.getElementById("drawer-meta").textContent = p.timeline || "";
  document.getElementById("drawer-summary").textContent = p.summary || "";
  document.getElementById("drawer-details").textContent = p.details || "";
  const tags = (p.techStack || "").split(",").map(t => t.trim()).filter(Boolean);
  document.getElementById("drawer-tags").innerHTML = tags.map(t => `<span class="tag">${t}</span>`).join("");
  drawer.classList.add("open");
  backdrop.classList.add("open");
}
function closeDrawer() {
  drawer.classList.remove("open");
  backdrop.classList.remove("open");
}
document.getElementById("drawer-close").addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);

// Inquiry form -> Spring Boot Backend + WhatsApp
document.getElementById("inquiry-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const status = document.getElementById("form-status");
  const btn = document.getElementById("submit-btn");

  const payload = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    subject: form.subject.value.trim() || "Portfolio Inquiry",
    message: form.message.value.trim()
  };

  btn.disabled = true;
  btn.textContent = "Sending...";
  status.textContent = "";

  try {
    const res = await fetch(`${CONFIG.API_BASE_URL}/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (res.ok) {
      form.reset();
      status.textContent = "Saved! Opening WhatsApp...";
      showToast("Inquiry submitted successfully");
      if (data.whatsappUrl) {
        window.open(data.whatsappUrl, "_blank", "noopener");
      }
    } else {
      status.textContent = "Please check your inputs.";
    }
  } catch (err) {
    const text = `Hi Aditya, I submitted an inquiry on your portfolio.
Name: ${payload.name}
Email: ${payload.email}
Message: ${payload.message}`;
    const url = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    status.textContent = "Backend offline — opening WhatsApp directly.";
    window.open(url, "_blank", "noopener");
  } finally {
    btn.disabled = false;
    btn.textContent = "Send Inquiry";
  }
});

loadProjects();
