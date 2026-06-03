document.addEventListener("DOMContentLoaded", () => {
    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("searchInput");
    const searchResults = document.getElementById("searchResults");

    let travelData = [];

    fetch("travel_recommendation_api.json")
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            travelData = data;
            console.log("Travel data successfully fetched:", travelData);
        })
        .catch(error => {
            console.error("Error fetching travel recommendations:", error);
            if (searchResults) {
                searchResults.innerHTML = `<p class="error-msg">Failed to load recommendations. Please try again later.</p>`;
            }
        });

    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const keyword = searchInput.value.toLowerCase().trim();
            if (!keyword) return;

            displayResults(keyword);
        });

        searchForm.addEventListener("reset", () => {
            if (searchResults) {
                searchResults.innerHTML = "";
            }id ="searchResults"
        });
    }

    function displayResults(keyword) {
        if (!searchResults) return;
        searchResults.innerHTML = "";

        let matches = [];

        if (keyword.includes("beach")) {
            matches = travelData.beaches || [];
        } else if (keyword.includes("temple")) {
            matches = travelData.temples || [];
        } else if (keyword.includes("japan") || keyword.includes("brazil") || keyword.includes("australia") || keyword.includes("country") || keyword.includes("countries")) {
            if (travelData.countries) {
                travelData.countries.forEach(country => {
                    if (keyword.includes(country.name.toLowerCase()) || keyword === "country" || keyword === "countries") {
                        matches = matches.concat(country.cities);
                    }
                });
            }
        }

        if (matches.length === 0) {
            searchResults.innerHTML = `
                <div class="about-container">
                    <h2>No Results Found</h2>
                    <p>Try searching for keywords like "beaches", "temples", "Japan", or "Brazil".</p>
                </div>`;
            return;
        }

        const resultsGrid = document.createElement("div");
        resultsGrid.className = "recommendations-grid";

        matches.forEach(place => {
            const card = document.createElement("div");
            card.className = "recommendation-card";
            card.innerHTML = `
                <img src="${place.imageUrl}" alt="${place.name}">
                <div class="card-content">
                    <h3>${place.name}</h3>
                    <p>${place.description}</p>
                    <button class="explore-btn">Explore</button>
                </div>
            `;
            resultsGrid.appendChild(card);
        });

        searchResults.appendChild(resultsGrid);
    }
});