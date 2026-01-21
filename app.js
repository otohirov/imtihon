let container = document.querySelector(".container");

const creators = [
  { name: "Keepitreal", sales: "34.53 ETH", img: "img/Avatar (4).png" },
  { name: "DigiLab",    sales: "34.53 ETH", img: "img/Avatar (3).png" },
  { name: "GravityOne", sales: "34.53 ETH", img: "img/Avatar (5).png" },
  { name: "Juanie",     sales: "34.53 ETH", img: "img/Avatar (6).png" },
  { name: "BlueWhale",  sales: "34.53 ETH", img: "img/Artist Avatar.png" },
  { name: "Mr Fox",     sales: "34.53 ETH", img: "img/Avatar (7).png" },
  { name: "Shroomie",   sales: "34.53 ETH", img: "img/Avatar (8).png" },
  { name: "Robotica",   sales: "34.53 ETH", img: "img/Avatar (9).png" },
  { name: "RustyRobot", sales: "34.53 ETH", img: "img/Avatar (10).png" },
  { name: "Animakid",   sales: "34.53 ETH", img: "img/Avatar (11).png" },
  { name: "Dotgu",      sales: "34.53 ETH", img: "img/Avatar (12).png" },
  { name: "Ghiblier",   sales: "34.53 ETH", img: "img/Avatar (13).png" }
];

creators.forEach((item, index) => {
  let box = document.createElement("div");
  box.classList.add("box");

  box.innerHTML = `
    <div class="rank">${index + 1}</div>
    <div class="img-container">
      <img src="${item.img}" alt="${item.name}">
    </div>
    <h4 class="title">${item.name}</h4>
    <p class="sales">Total Sales: <span>${item.sales}</span></p>
  `

  container.appendChild(box);
});
