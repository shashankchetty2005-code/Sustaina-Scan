let map = L.map("map").setView([20, 10], 2);

// Base map
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 6,
}).addTo(map);

// Load country eco scores
let countryScores = {};

fetch("/static/data/country_scores.json")
    .then(res => res.json())
    .then(data => {
        countryScores = data;
    });

// Load world GeoJSON borders
fetch("/static/data/world.geojson")
    .then(res => res.json())
    .then(geoData => {
        L.geoJSON(geoData, {
            style: {
                color: "#00eaff",
                weight: 1,
                fillOpacity: 0.1
            },
            onEachFeature: (feature, layer) => {
                const countryName = feature.properties.ADMIN;

                layer.on("click", () => {
                    let scoreData = countryScores[countryName];

                    if (!scoreData) {
                        document.getElementById("countryName").innerText = countryName;
                        document.getElementById("ecoScoreText").innerText = 
                            "No data available for this country.";
                        return;
                    }

                    document.getElementById("countryName").innerText = countryName;
                    document.getElementById("ecoScoreText").innerText =
                        `Eco Score: ${scoreData.score}\nTips: ${scoreData.tips}`;
                });
            }
        }).addTo(map);
    });


// CSV Export button
document.getElementById("downloadBtn").onclick = () => {
    const rows = [["Country", "Score", "Tips"]];

    for (let c in countryScores) {
        rows.push([c, countryScores[c].score, countryScores[c].tips]);
    }

    let csv = rows.map(r => r.join(",")).join("\n");

    let blob = new Blob([csv], { type: "text/csv" });
    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "eco_scores.csv";
    a.click();
};
