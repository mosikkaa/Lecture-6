async function donwloadMovie1(){
    return new Promise((resolve,reject)=>{
        setTimeout(() =>{
            resolve('Movie 1 downloaded');
        },1000)
    })
}

async function donwloadMovie2(){
    return new Promise((resolve,reject)=>{
        setTimeout(() =>{
            resolve('Movie 2 downloaded');
        },2000)
    })
}

async function donwloadMovie3(){
    return new Promise((resolve,reject)=>{
        setTimeout(() =>{
            resolve('Movie 3 downloaded');
        },3000)
    })
}

async function loadMovies(){
    const movie1 = await donwloadMovie1();
    console.log(movie1);

    const movie2 = await donwloadMovie2();
    console.log(movie2);

    const movie3 = await donwloadMovie3();
    console.log(movie3);

    // console.log(movie1,movie2,movie3);
}

async function loadMovies2(){
    const result = await Promise.all([donwloadMovie1(), donwloadMovie2(),donwloadMovie3()]);
    console.log(result);
}


async function loadFastest(){
    const fastest = await Promise.race([donwloadMovie1(), donwloadMovie2(),donwloadMovie3()]);
    console.log(fastest);
}

loadMovies();
loadMovies2();
loadFastest();