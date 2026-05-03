const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// ✅ Populate dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let option = document.createElement("option");
    option.innerText = currCode;
    option.value = currCode;

    if (select.name === "from" && currCode === "USD") {
      option.selected = true;
    } else if (select.name === "to" && currCode === "INR") {
      option.selected = true;
    }

    select.append(option);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// ✅ Update flag
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let img = element.parentElement.querySelector("img");

  if (img) {
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
  }
};

// ✅ FINAL WORKING FETCH FUNCTION
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;

  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  try {
    // ✅ Reliable API
    const URL = `https://api.exchangerate-api.com/v4/latest/${fromCurr.value}`;

    let response = await fetch(URL);

    if (!response.ok) {
      throw new Error("API failed");
    }

    let data = await response.json();

    // ✅ Correct rate access
    let rate = data.rates[toCurr.value];

    if (!rate) {
      msg.innerText = "Conversion not available!";
      return;
    }

    let finalAmount = (amtVal * rate).toFixed(2);

    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;

  } catch (error) {
    console.error("Fetch Error:", error);
    msg.innerText = "Failed to fetch exchange rate!";
  }
};

// ✅ Button click
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

// ✅ Run on page load
window.addEventListener("load", () => {
  updateExchangeRate();
});