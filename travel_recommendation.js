const destination = document.getElementById("destination");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const resultsEl = document.querySelector(".results");

function generateStructure(name, img, description) {
  return `
            <div class="item">
              <img class="recImg" src=${img} alt="cityImg"/>
              <h3>${name}</h3>
              <p>${description}</p>
            </div><br>
        `;
}

searchBtn.onclick = async () => {
  const response = await fetch("./travel_recommendation_api.json");
  const data = await response.json();

  const filtered = [];

  for (const key in data) {
    if (key.includes(destination.value.toLowerCase())) {
      filtered.push(data[key]);
    }
  }

  if (destination.value.toLowerCase() === "countries") {
    resultsEl.innerHTML = filtered[0]
      .map((country) =>
        country.cities
          .map((city) =>
            generateStructure(city.name, city.imageUrl, city.description)
          )
          .join("")
      )
      .join("");
  } else {
    resultsEl.innerHTML = filtered[0]
      .map((item) => {
        return generateStructure(item.name, item.imageUrl, item.description);
      })
      .join("");
  }
};

clearBtn.onclick = () => {
  resultsEl.innerHTML = "";
  destination.value = "";
};
