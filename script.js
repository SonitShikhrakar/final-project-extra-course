// ========================================
// ROUTER
// ========================================


// Get all pages

const pages =
    document.querySelectorAll(".page");


// Get all navigation links

const navLinks =
    document.querySelectorAll("[data-route]");


// ========================================
// SHOW SELECTED PAGE
// ========================================

function showPage(route) {


    // Hide every page

    pages.forEach(function (page) {

        page.classList.remove("active");

    });


    // Find selected page

    const selectedPage =
        document.getElementById(route);


    // Show selected page

    if (selectedPage) {

        selectedPage.classList.add("active");

    }

}


// ========================================
// NAVIGATION CLICK
// ========================================

navLinks.forEach(function (link) {


    link.addEventListener(
        "click",
        function () {


            // Get route from data-route

            const route =
                link.getAttribute("data-route");


            // Show selected page

            showPage(route);

        }
    );

});



// ========================================
// CHECK CURRENT URL ROUTE
// ========================================

const currentRoute =
    window.location.hash.substring(1);


if (currentRoute) {


    // Open route from URL

    showPage(currentRoute);


} else {


    // Open Home by default

    showPage("home");

}



// ========================================
// COMMIT 5
// FIRST.ORG API
// MAP + FILTER
// ========================================



// ========================================
// API URL
// ========================================

const API_URL =
    "https://api.first.org/data/v1/countries";



// ========================================
// GET HTML ELEMENTS
// ========================================

const destinationGrid =
    document.getElementById(
        "destinationGrid"
    );


const searchInput =
    document.getElementById(
        "searchInput"
    );


const apiError =
    document.getElementById(
        "api-error"
    );


const loadingMessage =
    document.getElementById(
        "loadingMessage"
    );


const noResults =
    document.getElementById(
        "noResults"
    );



// ========================================
// STORE COUNTRY DATA
// ========================================

let countries = [];



// ========================================
// FETCH DESTINATIONS
// ========================================

async function fetchDestinations() {


    try {


        // Show loading message

        if (loadingMessage) {

            loadingMessage.style.display =
                "block";

        }



        // Fetch data from FIRST.org

        const response =
            await fetch(API_URL);



        // Check response

        if (!response.ok) {

            throw new Error(
                `HTTP Error: ${response.status}`
            );

        }



        // Convert response to JSON

        const result =
            await response.json();



        console.log(
            "FIRST.org API data:",
            result
        );



        // Get country data

        countries =
            Object.values(
                result.data
            );



        console.log(
            "Countries loaded:",
            countries
        );



        // Hide loading message

        if (loadingMessage) {

            loadingMessage.style.display =
                "none";

        }



        // Display destinations

        renderDestinations(
            countries
        );


    }


    catch (error) {


        // Show error in console

        console.error(
            "API Error:",
            error
        );



        // Hide loading message

        if (loadingMessage) {

            loadingMessage.style.display =
                "none";

        }



        // Show visible error

        if (apiError) {

            apiError.innerHTML = `

                <div class="api-error">

                    <h3>
                        Unable to load destinations
                    </h3>

                    <p>
                        Please check your internet
                        connection and try again.
                    </p>

                </div>

            `;

        }

    }

}



// ========================================
// RENDER DESTINATIONS USING .MAP()
// ========================================

function renderDestinations(
    destinationData
) {


    // Make sure grid exists

    if (!destinationGrid) {

        return;

    }



    // Clear previous cards

    destinationGrid.innerHTML =
        "";



    // Check if there are no results

    if (
        destinationData.length === 0
    ) {


        if (noResults) {

            noResults.style.display =
                "block";

        }


        return;

    }



    // Hide no results message

    if (noResults) {

        noResults.style.display =
            "none";

    }



    // Create cards using .map()

    const destinationCards =
        destinationData.map(
            function (country, index) {


                // Get country name

                const countryName =
                    country.country ||
                    "Unknown Country";



                // Get region

                const region =
                    country.region ||
                    "Region unavailable";



                // Create image URL

                const imageUrl =
                    `https://picsum.photos/seed/zovira-${index}/600/400`;



                // Return destination card

                return `

                    <article
                        class="destination-card"
                    >


                        <img
                            src="${imageUrl}"
                            alt="Travel destination in ${countryName}"
                            class="destination-image"
                            loading="lazy"
                        >



                        <div
                            class="destination-card-content"
                        >


                            <h3>
                                ${countryName}
                            </h3>



                            <p>

                                <strong>
                                    Region:
                                </strong>

                                ${region}

                            </p>



                            <p>

                                Discover the beauty,
                                culture, and adventure
                                of ${countryName}.

                            </p>



                            <button
                                class="btn btn-primary"
                            >

                                Explore

                            </button>


                        </div>


                    </article>

                `;

            }
        );



    // Add all cards to page

    destinationGrid.innerHTML =
        destinationCards.join("");

}



// ========================================
// FILTER USING .FILTER()
// ========================================

function filterDestinations(
    searchTerm
) {


    // Filter countries

    const filteredCountries =
        countries.filter(
            function (country) {


                // Get country name

                const countryName =
                    (
                        country.country ||
                        ""
                    ).toLowerCase();



                // Get region

                const region =
                    (
                        country.region ||
                        ""
                    ).toLowerCase();



                // Search country or region

                return (

                    countryName.includes(
                        searchTerm.toLowerCase()
                    )

                    ||

                    region.includes(
                        searchTerm.toLowerCase()
                    )

                );

            }
        );



    // Render filtered destinations

    renderDestinations(
        filteredCountries
    );

}



// ========================================
// SEARCH INPUT
// ========================================

if (searchInput) {


    searchInput.addEventListener(
        "input",
        function () {


            // Get search text

            const searchTerm =
                searchInput.value.trim();



            // Filter destinations

            filterDestinations(
                searchTerm
            );

        }
    );

}



// ========================================
// START API REQUEST
// ========================================

fetchDestinations();
// ========================================
// COMMIT 6
// CONTACT FORM + VALIDATION
// ========================================

const contactForm =
    document.getElementById("contactForm");

const nameInput =
    document.getElementById("name");

const emailInput =
    document.getElementById("email");

const destinationInput =
    document.getElementById("travelDestination");

const travelDateInput =
    document.getElementById("travelDate");

const messageInput =
    document.getElementById("message");

const nameError =
    document.getElementById("nameError");

const emailError =
    document.getElementById("emailError");

const destinationError =
    document.getElementById("destinationError");

const dateError =
    document.getElementById("dateError");

const messageError =
    document.getElementById("messageError");

const formSuccess =
    document.getElementById("formSuccess");


// ========================================
// FORM SUBMISSION
// ========================================

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            // Stop page from refreshing

            event.preventDefault();


            // Clear previous messages

            nameError.textContent = "";
            emailError.textContent = "";
            destinationError.textContent = "";
            dateError.textContent = "";
            messageError.textContent = "";

            formSuccess.textContent = "";

            formSuccess.classList.remove("show");


            // Remove previous styles

            nameInput.classList.remove(
                "input-error",
                "input-success"
            );

            emailInput.classList.remove(
                "input-error",
                "input-success"
            );

            destinationInput.classList.remove(
                "input-error",
                "input-success"
            );

            travelDateInput.classList.remove(
                "input-error",
                "input-success"
            );

            messageInput.classList.remove(
                "input-error",
                "input-success"
            );


            let isValid = true;


            // ========================================
            // NAME VALIDATION
            // ========================================

            const name =
                nameInput.value.trim();


            if (name === "") {

                nameError.textContent =
                    "Please enter your name.";

                nameInput.classList.add(
                    "input-error"
                );

                isValid = false;

            } else if (name.length < 3) {

                nameError.textContent =
                    "Name must be at least 3 characters.";

                nameInput.classList.add(
                    "input-error"
                );

                isValid = false;

            } else {

                nameInput.classList.add(
                    "input-success"
                );

            }


            // ========================================
            // EMAIL VALIDATION
            // ========================================

            const email =
                emailInput.value.trim();

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (email === "") {

                emailError.textContent =
                    "Please enter your email.";

                emailInput.classList.add(
                    "input-error"
                );

                isValid = false;

            } else if (
                !emailPattern.test(email)
            ) {

                emailError.textContent =
                    "Please enter a valid email address.";

                emailInput.classList.add(
                    "input-error"
                );

                isValid = false;

            } else {

                emailInput.classList.add(
                    "input-success"
                );

            }


            // ========================================
            // DESTINATION VALIDATION
            // ========================================

            const destination =
                destinationInput.value.trim();


            if (destination === "") {

                destinationError.textContent =
                    "Please enter your preferred destination.";

                destinationInput.classList.add(
                    "input-error"
                );

                isValid = false;

            } else {

                destinationInput.classList.add(
                    "input-success"
                );

            }


            // ========================================
            // DATE VALIDATION
            // ========================================

            const travelDate =
                travelDateInput.value;


            if (travelDate === "") {

                dateError.textContent =
                    "Please select a travel date.";

                travelDateInput.classList.add(
                    "input-error"
                );

                isValid = false;

            } else {

                const selectedDate =
                    new Date(travelDate);

                const today =
                    new Date();

                today.setHours(
                    0,
                    0,
                    0,
                    0
                );


                if (selectedDate < today) {

                    dateError.textContent =
                        "Travel date cannot be in the past.";

                    travelDateInput.classList.add(
                        "input-error"
                    );

                    isValid = false;

                } else {

                    travelDateInput.classList.add(
                        "input-success"
                    );

                }

            }


            // ========================================
            // MESSAGE VALIDATION
            // ========================================

            const message =
                messageInput.value.trim();


            if (message === "") {

                messageError.textContent =
                    "Please enter a message.";

                messageInput.classList.add(
                    "input-error"
                );

                isValid = false;

            } else if (message.length < 10) {

                messageError.textContent =
                    "Message must be at least 10 characters.";

                messageInput.classList.add(
                    "input-error"
                );

                isValid = false;

            } else {

                messageInput.classList.add(
                    "input-success"
                );

            }


            // ========================================
            // SUCCESS
            // ========================================

            if (isValid) {

                formSuccess.textContent =
                    "Thank you! Your travel request has been submitted successfully.";

                formSuccess.classList.add(
                    "show"
                );


                // Reset form

                contactForm.reset();


                // Remove green borders

                nameInput.classList.remove(
                    "input-success"
                );

                emailInput.classList.remove(
                    "input-success"
                );

                destinationInput.classList.remove(
                    "input-success"
                );

                travelDateInput.classList.remove(
                    "input-success"
                );

                messageInput.classList.remove(
                    "input-success"
                );

            }

        }
    );

}