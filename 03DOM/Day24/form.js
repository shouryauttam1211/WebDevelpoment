const form = document.querySelector("form");

//                  INPUT
// form.addEventListener('input', (event)=>{
//     console.log(event.target.value);
// })


//                  CLICK
// form.addEventListener('click', (event)=>{
//     console.log(event.target.value);
// })


//                   CHANGE
// form.addEventListener('change', (event)=>{
//     console.log(event.target.value);
// })


//                   FOCUS
// form.addEventListener('focus', (event)=>{
//     console.log(event.target.value);
// })


//                 FOCUSOUT OR BLUR
// form.addEventListener('focusout', (event)=>{
//     console.log(event.target.value);
// })


//                  DOUBLE CLICK
// form.addEventListener('dblclick', (event)=>{
//     console.log(event.target.value);
// })


//     LIKE ALL OF THIS THERE ARE THREE MORE : SUBMIT< RESET AND FORMDATA




///        WE NEED TO GET ACCESS NOW

// form.addEventListener('submit', (event)=>{

//     event.preventDefault();

//     const first = document.getElementById("first");
//     const second = document.getElementById("second");
//     const third = document.getElementById("third");

//     console.log(first.value);
//     console.log(second.value);
//     console.log(third.value);

// });


//           NOW WE CAN ACCESS BY USING FORMDATA IT IS LIKE A API

form.addEventListener('submit', (event)=>{

    event.preventDefault();

    const data = new FormData(form);
    console.log(data);
    
});