

const obj = fetch(`http://api.weatherapi.com/v1/current.json?key=14fca10b760542ec961115640262506&q=London&aqi=yes`);


//           WE ARE NOT USING THIS
// setTimeout(()=>{
//     console.log(obj);
// },2000)


//  WE USING THEN
// obj.then((data)=>{
//     console.log(data);
// }).catch((error)=>{
//     console.log(error);
// })

obj.then((data) => {
    const response = data.json();

    response.then((response) => {
        console.log(response);
    });
});