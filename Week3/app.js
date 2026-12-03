
const screens = document.querySelectorAll(".screen");

function show(id) {
  screens.forEach(screen => {
    screen.classList.toggle("hidden", screen.id !== id);
  });

  document.getElementById("home").classList.toggle(
    "hidden", id !== "home"
  );
}

// Splash Screen
setTimeout(() => show("login"), 2000);

// Navigation
document.addEventListener("click", e => {
  if (e.target.id === "toRegister") {
    e.preventDefault();
    show("register");
  }

  if (e.target.id === "toLogin") {
    e.preventDefault();
    show("login");
  }

  if (e.target.id === "logout") {
    show("login");
  }
});

// Register
document.getElementById("regForm").addEventListener(
  "submit", e => {
    e.preventDefault();

    const form = new FormData(e.target);

    const user = {
      name: form.get("name").trim(),
      email: form.get("email").trim(),
      password: form.get("password")
    };

    if (user.password.length < 6) {
      document.getElementById("regMsg").textContent =
        "Password must be at least 6 characters.";
      return;
    }

    localStorage.setItem("user", JSON.stringify(user));

    document.getElementById("regMsg").textContent =
      "Account created successfully!";

    setTimeout(() => show("login"), 1000);
  }
);

// Login
document.getElementById("logForm").addEventListener(
  "submit", e => {
    e.preventDefault();

    const form = new FormData(e.target);

    const email = form.get("email").trim();
    const password = form.get("password");

    const user = JSON.parse(
      localStorage.getItem("user") || "null"
    );

    if (
      user &&
      user.email === email &&
      user.password === password
    ) {
      document.getElementById("welcomeText").textContent =
        "Welcome, " + user.name + "!";

      document.getElementById("logMsg").textContent = "";

      show("home");
      displayNotices();

    } else {
      document.getElementById("logMsg").textContent =
        "Invalid email or password.";
    }
  }
);

// Campus Notices
function getNotices() {
  return JSON.parse(
    localStorage.getItem("notices") || "[]"
  );
}

// Add Notice
document.getElementById("noticeForm").addEventListener(
  "submit", e => {
    e.preventDefault();

    const form = new FormData(e.target);

    const notice = {
      id: Date.now(),
      title: form.get("title").trim(),
      category: form.get("category"),
      content: form.get("content").trim(),
      date: new Date().toLocaleString()
    };

    const notices = getNotices();
    notices.unshift(notice);

    localStorage.setItem(
      "notices", JSON.stringify(notices)
    );

    e.target.reset();
    displayNotices();
  }
);

// Display Notices
function displayNotices() {
  const noticeList = document.getElementById("noticeList");
  const notices = getNotices();

  noticeList.innerHTML = "";

  document.getElementById("noticeCount").textContent =
    notices.length;

  if (notices.length === 0) {
    noticeList.textContent = "No campus notices available yet.";
    return;
  }

  notices.forEach(notice => {
    const card = document.createElement("article");
    card.className = "notice";

    const title = document.createElement("h3");
    title.textContent = notice.title;

    const category = document.createElement("span");
    category.className = "category";
    category.textContent = notice.category;

    const content = document.createElement("p");
    content.textContent = notice.content;

    const date = document.createElement("small");
    date.textContent = "Posted: " + notice.date;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
      if (!confirm("Delete this notice?")) return;

      const updated = getNotices().filter(
        item => item.id !== notice.id
      );

      localStorage.setItem(
        "notices", JSON.stringify(updated)
      );

      displayNotices();
    });

    card.append(title, category, content, date, deleteBtn);
    noticeList.appendChild(card);
  });
}

// Dark Mode
function toggleTheme() {
  const html = document.documentElement;

  const dark = html.dataset.theme === "dark";

  html.dataset.theme = dark ? "light" : "dark";

  document.getElementById("homeTheme").textContent =
    dark ? "Dark" : "Light";
}

document.getElementById("homeTheme").addEventListener(
  "click", toggleTheme
);
