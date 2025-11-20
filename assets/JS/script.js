let data = [
  {
    imgSource: "./assets/img/food_5_dark.jpg",
    text: "Perle de Mer au Bain Doré",
  },
  {
    imgSource: "./assets/img/food_7_dark.jpg",
    text: "Harmonie Grillée et Fondante",
  },
  {
    imgSource: "./assets/img/food_4_dark.jpg",
    text: "Le burger signature",
  },
  {
    imgSource: "./assets/img/food_10_dark.jpg",
    text: "L'océan Rosé",
  },
  {
    imgSource: "./assets/img/food_1_dark.jpg",
    text: "Le Jardin du Boucher",
  },
  {
    imgSource: "./assets/img/food_11_dark.jpg",
    text: "Blancheur Acidulée",
  },
];


data.forEach(element => {
    part1.innerHTML += `<div class="Texte-image">
<img class="image-carousel" src="${element.imgSource}" alt="">
 <p class="a">
 ${element.text}
</p>
</div>`
    part2.innerHTML += `<div class="Texte-image">
<img class="image-carousel" src="${element.imgSource}" alt="">
 <p class="a">
 ${element.text}
</p>
</div>`
});