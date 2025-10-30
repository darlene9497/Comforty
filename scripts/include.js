async function loadHTML(id, url) {
    const el = document.getElementById(id);
    const response = await fetch(url);
    const text = await response.text();
    el.innerHTML = text;
}

loadHTML("navbar", "/html/navbar.html");
loadHTML("footer", "/html/footer.html");
