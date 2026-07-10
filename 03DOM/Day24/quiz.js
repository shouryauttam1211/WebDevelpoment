const original_answer = ["Delhi", "West Indies", "Charles Babbage", "Hyper Text Markup Language", "Mars", "Styling", "Programming Language", "img", "Sun Microsystems", "console.log()"];

const form = document.querySelector("form");

form.addEventListener("submit",(event)=>{

    event.preventDefault();
    const data = new FormData(form);

    const answer = Array.from(data.values());
    // console.log(answer);

    let result = 0;
    for(let i=0;i<answer.length;i++){
        if(answer[i]===original_answer[i]){
            result++;
        }
    }

    console.log(result);

})