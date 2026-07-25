const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll("[data-route]");

function showPage(route) {
    pages.forEach(function (page) {
        page.classList.remove("active");
    });
    const selectedPage =
        document.getElementById(route);
    if (selectedPage) {
        selectedPage.classList.add("active");

    }

}

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        const route =
            link.getAttribute("data-route");
        showPage(route);

    });
});


const currentRoute =
    window.location.hash.substring(1);

if (currentRoute) {

    showPage(currentRoute);

} else {

    showPage("home");

}