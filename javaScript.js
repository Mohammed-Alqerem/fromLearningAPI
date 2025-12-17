
const xhr=new XMLHttpRequest();

xhr.open("GET","https://forkify-api.herokuapp.com/api/search?q=pizza")

xhr.send();

xhr.onreadystatechange= function(){

    if(xhr.readyState == 4){
    
       const response= JSON.parse(xhr.responseText);
       const count=response.count;
       const data= response.recipes;

       const res= data.map(recipe=>{
        return `
        
        <div class="col-xxl-3 col-lg-4 col-md-6 col-12">
         <div class="recipe">
           <h1>${recipe.publisher}</h1>
          <h3>${recipe.title}</h3>
          <img class="img-fluid w-100" src="${recipe.image_url}"/>
        </div>
        </div>
        `;
       }).join(' ');

       console.log(data);
       document.querySelector(".products .row").innerHTML=res;

    }
};



