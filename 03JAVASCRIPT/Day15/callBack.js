// 1 function ke nadar mai doosre function ka reference pass ker rha hoon uske hum callback function bolte hain

function names (greet){
    console.log("my name is Shourya");
    greet();
}

function greet(){
    console.log("Good Morning!")
}

names(greet);

// setInterval(greet, 2000);