const quotes = [
  "Success is the sum of small efforts repeated day in and day out.",
  "Dream big. Start small. Act now.",
  "The best way to predict the future is to create it.",
  "Do what you can, with what you have, where you are.",
  "Every accomplishment starts with the decision to try.",
  "Difficult roads often lead to beautiful destinations.",
  "Don't watch the clock; do what it does. Keep going.",
  "Your only limit is your mind.",
  "Small steps every day add up to big results.",
  "Believe you can and you're halfway there.",
  "Failure is not the opposite of success; it's part of success.",
  "Opportunities don't happen. You create them.",
  "Be so good they can't ignore you.",
  "The secret of getting ahead is getting started.",
  "Stay patient and trust your journey.",
  "Action is the foundational key to all success.",
  "Don't be afraid to give up the good to go for the great.",
  "Great things never come from comfort zones.",
  "Consistency beats intensity.",
  "The future depends on what you do today."
];


// const button = document.querySelector("button");

// button.addEventListener('click',()=>{

// const text = document.getElementById("quote");   
// const index = Math.floor(Math.random() * quotes.length);
// text.textContent = quotes[index]; 

// })



//  WHEN WE PRESS THE PARTICULAR KEY LIKE ENTER
// button.addEventListener('keydown',(event)=>{

// if(event.key==="Enter"){
// const text = document.getElementById("quote");   
// const index = Math.floor(Math.random() * quotes.length);
// text.textContent = quotes[index]; 
// }

// })




const button = document.querySelector("button");

button.addEventListener('click',(event)=>{

console.log(event.target);
const text = document.getElementById("quote");   
const index = Math.floor(Math.random() * quotes.length);
text.textContent = quotes[index]; 

})



