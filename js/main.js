const root = document.documentElement;
const currentPage = document.body.dataset.page;
const themeKey = "myhomepage-theme";
const savedTheme = localStorage.getItem(themeKey);

if (savedTheme) {
  root.dataset.theme = savedTheme;
}

const updateThemeButtons = () => {
  const isDark = root.dataset.theme === "dark";
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.textContent = isDark ? "Light Mode" : "Night Mode";
  });
};

updateThemeButtons();

document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    localStorage.setItem(themeKey, nextTheme);
    updateThemeButtons();
  });
});

document.querySelectorAll(".nav a").forEach((link) => {
  const href = link.getAttribute("href");
  if (
    (currentPage === "index" && href === "index.html") ||
    (currentPage === "about" && href === "about.html") ||
    (currentPage === "contact" && href === "contact.html")
  ) {
    link.classList.add("is-active");
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const demoForm = document.querySelector("[data-demo-form]");
if (demoForm) {
  demoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = demoForm.querySelector("[data-form-feedback]");
    feedback.textContent = "문의가 정상적으로 등록된 것으로 처리했습니다. 실제 연동 시 관리자 대시보드와 연결하면 됩니다.";
    demoForm.reset();
  });
}

const loginForm = document.querySelector("[data-login-form]");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = loginForm.querySelector("[data-login-feedback]");
    feedback.textContent = "관리자 인증을 확인하는 중입니다.";

    window.setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 500);
  });
}
