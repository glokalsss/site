let vk = document.querySelector("#vk");
let tg = document.querySelector("#tg");
let mail = document.querySelector("#mail");
let github = document.querySelector("#github");
let scrollBtn = document.querySelector("#scrollBtn");
let skills = document.querySelector(".skills");

vk.onclick = function () {
    alert('Не владею')
};

tg.onclick = function () {
    window.open("https://t.me/glokalsss");
};

mail.onclick = function () {
    alert("p3626334@gmail.com")
};

github.onclick = function () {
    window.open("https://github.com/glokalsss");
};

scrollBtn.onclick = function () {
    skills.scrollIntoView({
        behavior: "smooth"
    });
};
