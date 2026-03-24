const express = require("express");

const app = express();
const port = 3000;

//1. Be Polite, Greet the user. URL: /greetings/<username-parameter>
app.get("/greetings/:username", (req, res) => {
  res.send(`Hello there, ${req.params.username}`);
});

//2. Rolling the dice. URL: /roll/<number-parameter>
app.get("/roll/:number", (req, res) => {
  const limit = Number(req.params.number);
  if (isNaN(limit)) {
    res.send("You must specify a number.");
  }
  const rolledNumber = Math.floor(Math.random() * limit);
  res.send(`You rolled a ${rolledNumber}.`);
});

//3. I want that one! URL: /collectibles/<index-parameter>
app.get("/collectibles/:index", (req, res) => {
  const collectibles = [
    { name: "shiny ball", price: 5.95 },
    { name: "autographed picture of a dog", price: 10 },
    { name: "vintage 1970s yogurt SOLD AS-IS", price: 0.99 },
  ];
  if (req.params.index >= collectibles.length) {
    res.send("This item is not yet in stock. Check back soon!");
  }
  const { name, price } = collectibles[req.params.index];
  res.send(`So, you want this ${name}? For ${price}, it can be yours!`);
});

// 4. Filter shoes by query parameters. URL: /shoes
app.get("/shoes", (req, res) => {
  const shoes = [
    { name: "Birkenstocks", price: 50, type: "sandal" },
    { name: "Air Jordans", price: 500, type: "sneaker" },
    { name: "Air Mahomeses", price: 501, type: "sneaker" },
    { name: "Utility Boots", price: 20, type: "boot" },
    { name: "Velcro Sandals", price: 15, type: "sandal" },
    { name: "Jet Boots", price: 1000, type: "boot" },
    { name: "Fifty-Inch Heels", price: 175, type: "heel" },
  ];

  const minPrice = req.query["min-price"];
  const maxPrice = req.query["max-price"];
  const type = req.query.type;

  const filteredShoes = shoes.filter((shoe) => {
    const matchesMinPrice = !minPrice || shoe.price >= Number(minPrice);
    const matchesMaxPrice = !maxPrice || shoe.price <= Number(maxPrice);
    const matchesType = !type || shoe.type.toLowerCase() === type.toLowerCase();

    return matchesMinPrice && matchesMaxPrice && matchesType;
  });
  res.send(filteredShoes);
});

app.listen(port, (req, res) => {
  console.log(`'Listening on port ${port}'`);
});
