let advice = document.querySelector(".advice");
let adviceId = document.querySelector(".card span");
let iconButton = document.querySelector(".icon");

async function updateAdvice() {
  try {
    const response = await fetch("	https://api.adviceslip.com/advice");
    // console.log(response);
    const data = await response.json();
    const rates = data.slip;

    adviceId.textContent = rates.id;
    advice.textContent = rates.advice;
  } catch (error) {
    console.error("خطأ في البيانات", error);
  }
}

iconButton.addEventListener("click", updateAdvice);

updateAdvice();
