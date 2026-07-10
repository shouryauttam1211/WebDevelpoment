document.body.addEventListener("click",(event)=>{

    const circle = document.createElement("div");
    circle.className = "circle";
    circle.textContent = "Hi";

    const x = event.clientX;
    const y = event.clientY;

    circle.style.left = `${x-25}px`
    circle.style.top =  `${y-25}px`

    const color = ["red","blue","aqua","green","yellow","pink "]
 
    document.body.appendChild(circle);
    circle.style.backgroundColor = color[Math.floor(Math.random()*color.length)];

    setTimeout(()=>{
        circle.remove();
    },5000)

})