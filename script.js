const api = "https://api.adviceslip.com/advice";


const adviceId = document.getElementById("adviceId");
const adviceText = document.getElementById("adviceText");
const fetchAdviceBtn = document.getElementById("fetchAdviceBtn");

fetchAdviceBtn.addEventListener("click", getAdvice)

async function getAdvice() {

    try {
        const response = await fetch(api);

        const data = await response.json();

        adviceId.textContent = data.slip.id;
        adviceText.textContent = `“${data.slip.advice}”`;
    }catch (error) {
    adviceText.textContent = "Something went wrong. Try again.";
  }
    
}