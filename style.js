let btn = document.querySelector('button');
let h2 = document.querySelector('h2');
let inner = document.querySelector('.inner');
let bottom = document.querySelector('.buttom');
let loader = document.querySelector('.loader')
let main = document.querySelector('main');


let grow = 0;
let l = 0;
main.style.visibility = 'hidden';


let to = setInterval(function(){
    l++
    loader.style.width = l + "%";
    console.log(l);
    
},50)

setTimeout(function(){
    clearInterval(to)
    main.style.visibility = 'visible';
    loader.style.visibility = 'hidden';
},5000)


btn.addEventListener('click',()=>{

    let ran = 50+Math.floor(Math.random()*50);

    btn.style.pointerEvents = 'none';
    btn.style.opacity = '0.5';

    let int = setInterval(function(){
        grow++;
        h2.innerHTML = grow + '%';
        inner.style.width = grow + '%';
        btn.innerHTML = "Downloading..."
    },ran);


    setTimeout(function(){
        clearInterval(int);
        btn.innerHTML = "Downloaded"
        let h3 = document.createElement('n3');
        h3.innerHTML = `it is downloaded within ${(ran*100)/ran} min`;
        console.log(h3);
        

    },ran*100)
})