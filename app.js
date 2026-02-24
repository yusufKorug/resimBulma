const formWrapper = document.querySelector(".form-wrapper");
const form = document.querySelector("#form");
const searchInput = document.querySelector("#search-Input");
const buttonWrapper = document.querySelector(".button-wrapper");
const searchButton = document.querySelector("#searchButton");
const clearButton = document.querySelector("#clearButton");
const imageListWrapper = document.querySelector(".imageList-wrapper");
runEventListener();

function runEventListener() {
  form.addEventListener("submit", search);
  clearButton.addEventListener("click", clear);
}

function clear() {
  searchInput.value = "";
  Array.from(imageListWrapper.children).forEach((child) => child.remove());
}

function search(e) {
  e.preventDefault(); // Formun yeniden yüklenmesini engeller
  const value = searchInput.value.trim();

  fetch(`https://api.unsplash.com/search/photos?query=${value}`, {
    method: "GET",
    headers: {
      Authorization: "Client-ID gGu8Qj_V8yhbamD2zl0n_LbAFKsWdVo9K6th8v6Joaw",
    },
  })
    .then((res) => res.json())
    .then((data) => {
      Array.from(data.results).forEach((image) => {
        // console.log(image.urls.small)
        addImageToUI(image.urls.small);
      });
    })
    .catch((err) => console.log(err));
}

function addImageToUI(url) {
  const div = document.createElement("div");
  div.className = "card";
  const img = document.createElement("img");
  img.setAttribute("src", url);
  img.height = "400";
  img.width = "400";
  div.appendChild(img);
  imageListWrapper.append(div);
}
