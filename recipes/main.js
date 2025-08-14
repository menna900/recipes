async function basicFetch(){
    const output = document.getElementById("basicOutput");
    output.innerHTML = "Loading...";
    try{
        console.log(
        "Hello from our frist try-catch block in the fatch API session"
    );
        const response = await fetch ("https://dummyjson.com/recipes")
        .then(res => res.json());
        
        console.log(response);
        console.log(response.recipes);
        console.log(response.recipes[0]);
        console.log(response.recipes[0].name);
        output.innerHTML = `<div class="success">Request Successfull! </div>
        <h3>response data: </h3>
     <pre>Name: ${JSON.stringify(response.recipes[0] .name)}</pre>
     <pre>Name: ${JSON.stringify(response.recipes[0].ingredients)}</pre>
     <pre>Name: ${JSON.stringify(response.recipes[0].cuisine)}</pre>
     <pre>Name: ${JSON.stringify(response.recipes[0].difficulty)}</pre>
     <hr>
     <pre>Name: ${JSON.stringify(response.recipes[1] .name)}</pre>
     <pre>Name: ${JSON.stringify(response.recipes[1].ingredients)}</pre>
     <pre>Name: ${JSON.stringify(response.recipes[1].cuisine)}</pre>
     <pre>Name: ${JSON.stringify(response.recipes[1].difficulty)}</pre>
     `;
    }catch (err){
        console.log(err);
    }
}
