const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll("[data-route]");

function showPage(route) {
    pages.forEach(function (page) {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(route);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }
}

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        const route = link.getAttribute("data-route");
        showPage(route);
    });
});

const currentRoute = window.location.hash.substring(1);

if (currentRoute) {
    showPage(currentRoute);
} else {
    showPage("home");
}




const API_URL =
    "https://restcountries.com/v3.1/all?fields=name,flags,region,capital";

const destinationError =
    document.querySelector("#api-error");

async function fetchDestinations() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(
                `HTTP Error: ${response.status}`
            );
        }

        const countries = await response.json();

        console.log(
            "API data loaded successfully:",
            countries
        );

    } catch (error) {

        console.error("API Error:", error);

        if (destinationError) {

            destinationError.innerHTML = `
                <h3>Unable to load destination data</h3>
                <p>Please try again later.</p>
            `;

        }

    }

}

fetchDestinations();