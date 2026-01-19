# Frontend Mentor - Advice generator app solution

This is a solution to the [Advice generator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents
****
- [Frontend Mentor - Advice generator app solution](#frontend-mentor---advice-generator-app-solution)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Links](#links)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
    - [Useful resources](#useful-resources)
  - [Author](#author)
  - [Acknowledgments](#acknowledgments)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Generate a new piece of advice by clicking the dice icon

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Javascript
- Mobile-first workflow

### What I learned

```js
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
```
### Useful resources

- (https://www.youtube/BT4WzyT2g8k) - This helped me in hosting website online using GitHub pages.

## Author

- Website - [Raymond Chidubem Atuwaogu](https://www.your-site.com)
- Frontend Mentor - [@raymondatuwaogu](https://www.frontendmentor.io/profile/raymondatuwaogu)
- Twitter - [@yourusername](https://www.twitter.com/yourusername)



## Acknowledgments

Special thanks to TechyJaunt for this golden opportunity and to my teacher Stanley Okeke for his patience and guaidence in ensure a good learning proces
