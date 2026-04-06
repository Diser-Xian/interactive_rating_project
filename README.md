# Frontend Mentor - Interactive rating component solution

This is a solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

This project is an interactive rating component built to help users share feedback clearly and quickly. It includes a simple rating form where users can select a score from 1 to 5, submit their choice, and see a thank-you confirmation message.

The design is responsive, includes hover and active states for buttons, and uses JavaScript to handle selection and validation.

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating

### Screenshot

![](./images/ratingPage_prev.png)
![](./images/thankingPage_prev.png)


### Links

- Solution URL: [solution](https://www.frontendmentor.io/profile/Diser-Xian)
- Live Site URL: [https://diser-xian.github.io/interactive_rating_project/]

### My process

I started by examining the design files to understand the layout and requirements. Then I built the HTML structure with semantic elements for the rating section and thank you section. 

For styling, I used CSS custom properties for colors and focused on making it responsive with flexbox. I added hover effects and active states for the rating buttons.

The JavaScript part was the most challenging but rewarding. I added event listeners to handle rating selection and form submission. I implemented validation to ensure users select a rating before submitting, and replaced the basic browser alert with a custom in-page error message.

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- CSS Transition
- Javascript

### What I learned

Working on this project helped me understand how to create interactive web components. I learned about:

- Using `addEventListener` to make elements respond to user clicks
- Managing element visibility with `display` property changes
- Implementing form validation without relying on browser alerts
- Creating smooth animations with CSS transitions and transforms

Here's a code snippet I'm proud of - the rating selection logic:

```javascript
function score_listener(event){
    // Remove active class from all buttons
    for(let i = 0; i < btnScore.length; i++){
        btnScore[i].classList.remove("active");
    }
    // Add active class to clicked button
    event.target.classList.add("active");
    rateScore = event.target.textContent;
    israte = true;
}
```

### Continued development

I want to continue exploring more advanced JavaScript concepts like local storage for saving user preferences, and CSS animations with keyframes for more complex effects. I'd also like to learn about accessibility best practices to make sure my components work well for all users.


### AI Collaboration
I used GitHub Copilot as my coding assistant throughout this project. It helped me understand concepts, debug issues, and learn best practices. The AI provided guidance on improving user experience (like replacing alerts with in-page messages) and explained complex topics in simple terms, which was perfect for my learning level.


## Author

- Github - [Diser Xian](https://github.com/Diser-Xian/interactive_rating_project)
- Frontend Mentor - [@XDEV](https://www.frontendmentor.io/profile/Diser-Xian)
