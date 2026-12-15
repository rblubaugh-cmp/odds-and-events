const bank = [];
const odds = [];
const evens = [];

//Addin the number to the bank

function addNumber(num) {
  bank.push(num);
  render();
}

//Sorting one number from bank

function sortOne() {
  if (bank.length === 0) {
    return;
  }
  const firstNum = bank.shift();
  if (firstNum % 2 === 0) {
    evens.push(firstNum);
  } else {
    odds.push(firstNum);
  }
  render();
}

//Sort all the numbers within bank

function sortAll() {
  while (bank.length > 0) {
    const firstNum = bank.shift();
    if (firstNum % 2 === 0) {
      evens.push(firstNum);
    } else {
      odds.push(firstNum);
    }
  }
  render();
}

//Building the form and buttons

function numberForm() {
  const form = document.createElement("form");
  form.innerHTML = `
<label>Add a number to the bank</label>
<input type="number" name="number"/>
<button type="submit">Add number</button>
<button type="button" id="sort-one">Sort One</button>
<button type="button" id="sort-all">Sort All</button>
`;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const numValue = Number(data.get("number"));
    addNumber(numValue);
  });

  form.querySelector("#sort-one").addEventListener("click", sortOne);
  form.querySelector("#sort-all").addEventListener("click", sortAll);

  return form;
}

function numberBucket(title, numbersArray) {
  const section = document.createElement("section");
  section.innerHTML = `
        <h2>${title}</h2>
        <output>${numbersArray.join(" ")}</output>

    `;
  return section;
}

function render() {
  const app = document.querySelector("#app");
  const h1 = document.createElement("h1");
  h1.textContent = "Odds and Events";
  app.innerHTML = "";
  app.append(
    h1,
    numberForm(),
    numberBucket("Bank", bank),
    numberBucket("Odds", odds),
    numberBucket("Evens", evens),
  );
}
render();
