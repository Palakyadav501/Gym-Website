const toggle = document.getElementById("toggle");
const links = document.getElementById("links");

toggle.onclick = () => {
    links.classList.toggle("active")
}