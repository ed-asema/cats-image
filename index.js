// setTimeout(() => {
//     console.log(0);
    
// },0)
// Promise.resolve(10).then(number =>{})
// console.log(number);
// // Async vs Sync
// // Async - micro task and macro task
// console.log(1);

// Promise.reject("error pr").then(n => {
//     return n + 10
// }).then(n2 => {
//     console.log(n2 * 2);
    
// }).catch(err => {
//     console.log(err);
    
// })


fetch("https://api.thecatapi.com/v1/images/search")
.then(res => res.json())
.then(cat => {
    console.log(cat);
    const img = document.createElement("img");
    img.src = cat[0].url;
    img.style.width = "300px";
    img.style.height = "300px";
    const body = document.querySelector("body");
    body.appendChild(img);
});

setInterval(() => {
    fetch("https://api.thecatapi.com/v1/images/search")
    .then(res => res.json())
    .then(cat => {
        console.log(cat);
        const img = document.createElement("img");
        img.src = cat[0].url;
        img.style.width = "300px";
        img.style.height = "300px";
        const body = document.querySelector("body");
        body.appendChild(img);
    });
}, 2000);