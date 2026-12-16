//hardcoded data
const manaBoxCards = [
  {
    Name: "Sol Ring",
    Quantity: "3",
    "Set Code": "cmm",
    Foil: "false",
  },
  { Name: "Sol Ring", Quantity: "1", "Set Code": "cmm", Foil: "true" },
];

const archidektCard = {
  Name: "Sol Ring",
  Quantity: "3",
  "Edition Code": "CMM",
  Finish: "Normal",
};

const archidektCards = [
  {
    Name: "Sol Ring",
    Quantity: "3",
    "Edition Code": "CMM",
    Finish: "Normal",
  },
  { Name: "Sol Ring", Quantity: "1", "Edition Code": "CMM", Finish: "Foil" },
];

// return object should look like:
/*
{name: "Spot, Felis catus",
quantity: 1,
set: "trc",
finish: normal || foil || special}
*/

const normalisingManaBoxData = (data) => {
  return data.map((card) => {
    return normaliseManaBoxCard(card);
  });
};

const normaliseManaBoxCard = (card) => {
  return {
    name: card.Name,
    set: card["Set Code"],
    quanitiy: card.Quantity,
    finish: cardFinish(card.Foil),
  };
};

const normaliseArchidektCard = (card) => {
  return {
    name: card.Name,
    quanitiy: card.Quantity,
    set: card["Edition Code"].toLowerCase(),
    finish: cardFinish(card.Finish),
  };
};

const normalisingArchidektData = (data) => {
  return data.map((card) => {
    return normaliseArchidektCard(card);
  });
};

const cardFinish = (finish) => {
  if (finish === "false" || finish.toLowerCase() === "normal") {
    return "normal";
  } else {
    return "foil";
  }
};

console.log(
  normalisingManaBoxData(manaBoxCards),
  "< manabox | archidekt >",
  normalisingArchidektData(archidektCards),
);
