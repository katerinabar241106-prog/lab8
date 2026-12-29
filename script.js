// Обратный звонок
const callbackForm = document.getElementById("callbackForm");

callbackForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("clientName").value;
    const email = document.getElementById("clientEmail").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    alert("Имя: " + name + "\nПочта: " + email +
          "\nТелефон: " + phone + "\nСообщение: " + message);
});

// Делим адрес на две части по знаку @
function checkEmail(email) {
    const parts = email.split("@");

    if (parts.length !== 2 || email.includes(" ") || email.includes("..")) {
        return false;
    }

    const login = parts[0];
    const domain = parts[1];

    if (login === "" || login.startsWith(".") || login.endsWith(".")) {
        return false;
    }

    if (!domain.includes(".") || domain.startsWith(".") || domain.endsWith(".")) {
        return false;
    }

    return true;
}

// Заявка на сайт
const siteForm = document.getElementById("siteForm");

siteForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const project = document.getElementById("project").value.trim();
    const email = document.getElementById("siteEmail").value.trim();
    const pages = Number(document.getElementById("pages").value);

    if (project.length < 2 || project.length > 60) {
        alert("Введите название проекта от 2 до 60 символов.");
    } else if (!checkEmail(email)) {
        alert("Проверьте адрес почты. Например, anna@example.ru");
    } else if (pages < 1 || pages > 100 || pages % 1 !== 0) {
        alert("Введите целое число страниц от 1 до 100.");
    } else {
        alert("Проект: " + project + "\nПочта: " + email + "\nСтраниц: " + pages);
    }
});

// Смена цвета шапки и подвала
const colorButton = document.getElementById("colorButton");
const header = document.querySelector(".header");
const footer = document.querySelector(".footer");

colorButton.addEventListener("click", function () {
    header.classList.toggle("blue");
    footer.classList.toggle("blue");
});
