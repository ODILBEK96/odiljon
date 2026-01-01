function checkPassword() {
    const pass = document.getElementById("password").value;
    if (pass === "1234") {
        document.getElementById("login").style.display = "none";
        document.getElementById("content").style.display = "block";
    } else {
        alert("Parol noto‘g‘ri");
    }
}

function setLang(lang) {
    if (lang === "uz") {
        edu.innerText = "Ta'lim";
        skills.innerText = "Ish malakasi";
        family.innerText = "Oila haqida";
    }
    if (lang === "ru") {
        edu.innerText = "Образование";
        skills.innerText = "Навыки";
        family.innerText = "О семье";
    }
    if (lang === "en") {
        edu.innerText = "Education";
        skills.innerText = "Skills";
        family.innerText = "Family";
    }
}
