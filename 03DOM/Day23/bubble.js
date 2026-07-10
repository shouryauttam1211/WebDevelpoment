const grandparents = document.getElementById("grandparents");
const parents = document.getElementById("parents");
const child = document.getElementById("child");

// EVENT BUBBLING AND EVENT CAPTURING

child.addEventListener('click',()=>{
    console.log("child Clicked")
},false)

parents.addEventListener('click',()=>{
    console.log("parents Clicked")
},false)

grandparents.addEventListener('click',()=>{
    console.log("grandparents Clicked")
},false)  




