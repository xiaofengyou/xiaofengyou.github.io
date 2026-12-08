
// ==============================
// 1. 获取 HTML 元素
// ==============================

const projectButton = document.querySelector(".primary-button");
const description = document.querySelector(".description");
const themeToggle = document.querySelector("#theme-toggle");


// ==============================
// 2. 首页按钮交互
// ==============================

if (projectButton && description) {
    projectButton.addEventListener("click", function () {
        description.textContent =
            "感谢你访问我的个人网站！欢迎查看我的项目和学习记录。";
    });
}


// ==============================
// 3. 初始化主题
// ==============================

if (themeToggle) {
    const savedTheme = localStorage.getItem("theme");

    // 如果保存的是 light，就使用浅色主题；
    // 其他情况默认使用深色主题。
    const initialTheme = savedTheme === "light" ? "light" : "dark";

    document.body.dataset.theme = initialTheme;

    themeToggle.textContent =
        initialTheme === "light" ? "🌙 Dark" : "☀️ Light";


    // ==============================
    // 4. 主题切换
    // ==============================

    themeToggle.addEventListener("click", function () {
        const currentTheme = document.body.dataset.theme;

        const newTheme = currentTheme === "dark" ? "light" : "dark";

        document.body.dataset.theme = newTheme;

        themeToggle.textContent =
            newTheme === "light" ? "🌙 Dark" : "☀️ Light";

        localStorage.setItem("theme", newTheme);
    });
}
