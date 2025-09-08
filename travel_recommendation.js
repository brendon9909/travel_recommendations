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

  if(filtered.length === 0){
    for(let x = 0; x < data.countries.length; x++){
        if(data.countries[x].name.toLowerCase().includes(destination.value.toLowerCase())){
            filtered.push(data.countries[x].cities)
        }
    }
  }

  if(filtered.length === 0){
    alert("there were no matches")
  }

  resultsEl.innerHTML = filtered[0]
    .map((item) => {
      return generateStructure(item.name, item.imageUrl, item.description);
    })
    .join("");
};

clearBtn.onclick = () => {
  resultsEl.innerHTML = "";
  destination.value = "";
};
