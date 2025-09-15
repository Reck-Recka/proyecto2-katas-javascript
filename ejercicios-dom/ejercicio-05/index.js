
const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

const container = document.createElement("div");
container.style.maxWidth = "100%";
container.style.margin = "auto";
container.style.padding = "20%";
container.style.border = "2px solid rgb(172, 224, 31)";
container.style.borderRadius = "12px";
container.style.backgroundColor = "black";

const title = document.createElement("h1");
title.textContent = "ALBUMS";
title.style.textAlign = "center";
title.style.color = "rgb(224, 137, 31)";
container.appendChild(title);

const ul = document.createElement("ul");
ul.style.listStyleType = "none";

for (let i = 0; i < albums.length; i++) {
  const li = document.createElement("li");
  li.textContent = albums[i];
  li.style.margin = "100px";
  li.style.color = "rgb(172, 224, 31)";
  ul.appendChild(li);
}

container.appendChild(ul);

document.body.appendChild(container);
