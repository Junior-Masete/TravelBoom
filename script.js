const searchBtn = document.querySelector(".search-btn");
const searchResults = document.querySelector(".search-results");
document.querySelector(".search-bar input").value = "";


const recommendations = {
    "temples": [
        {
            "name": "delhi",
            "description": "An iconic symbol of love and a masterpiece of Mughal architecture.",
            "imgLocation": "delhi_temple.jpg"
        },
        {
            "name": "Shri Temple",
            "description": "The largest religious monument in the world.",
            "imgLocation": "shri_temple.jpg"
        }
    ],
    "beaches": [
        {
            "name": "Science Summer",
            "description": "An island known for its stunning turquoise waters and luxurious overwater bungalows.",
            "imgLocation": "science_summer.jpg"
        },
        {
            "name": "Port Elizabeth Beach",
            "description": "Stunning beach that is based in South Africa",
            "imgLocation": "Coast-Hobie-Beach-Summer.jpg"
        }
    ]
}

const clearBtn = document.createElement('button');
    clearBtn.textContent = "CLEAR";
    clearBtn.classList.add("clear-btn");

    

searchBtn.addEventListener('click', () => {
    //searchResults.innerHTML = "";
    
    searchResults.appendChild(clearBtn);
    const searchInput = document.querySelector(".search-bar input").value.trim();
    
    if(searchInput){
        if(searchInput.toLowerCase() === "beach"){
            const myCard = createCardResult(recommendations.beaches[0].name, recommendations.beaches[0].description, recommendations.beaches[0].imgLocation);
            const myCard2 = createCardResult(recommendations.beaches[1].name, recommendations.beaches[1].description, recommendations.beaches[1].imgLocation);
            searchResults.appendChild(myCard);
            searchResults.appendChild(myCard2);
        }
        else if(searchInput.toLowerCase() === "temple"){
            const myCard = createCardResult(recommendations.temples[0].name, recommendations.temples[0].description, recommendations.temples[0].imgLocation);
            const myCard2 = createCardResult(recommendations.temples[1].name, recommendations.temples[1].description, recommendations.temples[1].imgLocation);
            searchResults.appendChild(myCard);
            searchResults.appendChild(myCard2);
        }
        else{
            const card = document.createElement('div');
            card.innerText = "No matching destinations found. Try another keyword!";
            searchResults.appendChild(card);
        }
    }
    else{
        const card = document.createElement('div');
        card.innerText = "Please enter a destination or keyword to search.";
        searchResults.appendChild(card);
    }

    searchResults.style.display = "block";
    
});

clearBtn.addEventListener('click', () => {
    searchResults.innerHTML = "";
    searchResults.style.display = "none";
})

function createCardResult(title, description, imgLoc){
    const card = document.createElement('div');
    card.classList.add('card');

    const cardTitle=document.createElement('h2');
    cardTitle.classList.add('card_title');
    cardTitle.innerText = title;

    const cardImg=document.createElement('div');
    cardImg.classList.add('card-img');

    const img=document.createElement('img');
    img.setAttribute('src',"./Images/"+imgLoc);

    cardImg.appendChild(img);


    const cardInfo=document.createElement('p');
    cardInfo.classList.add('card_info');
    cardInfo.innerText = description;

    card.appendChild(cardTitle);
    card.appendChild(cardImg);
    card.appendChild(cardInfo);

    return card;
}