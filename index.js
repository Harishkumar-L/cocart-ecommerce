const arr=["d.jpg","d1.jpg","d2.png","d3.png","d4.png","d5.png","d6.png","d7.png","d8.png"];
let index=0;
let size=arr.length;
setInterval(()=>{
    index=(index+1)%size;
    document.getElementById("image").src=arr[index];
},3000);
function ac(){
   document.getElementById("alertcontainer").innerHTML=`
   <div class="alert alert-success alert-dissmisible fade show" role="alert">
   Item Was Sucessfully Added
   </div>`;
   setTimeout(()=>{
    alertcontainer.innerHTML="";
   },3000);
}
function bn(){
   const name= prompt("Your Name");
   if(name===""){
    alert("Error!!Enter your name!!!");
    return;
   }
   let add= prompt("Hello"+" "+name+" !!"+"Please enter your Adrress:");
   if(add===""){
    alert("Error!!Wrong Address!!");
    return;
   }
    let c=confirm("Are you willing to buy it?");
    if(c===true){
    alert("Item was sucessfully Ordered!!");
    }
    if(c===false){
        alert("Your Order was cancelled!!");
    }
}
const search=document.getElementById("search");
search.addEventListener("input",function(){
    const value=this.value.toLowerCase();
    document.querySelectorAll(".product").forEach(product=>{
    const name=product.querySelector(".product-name").textContent.toLowerCase();
    if(name.includes(value)){
        product.style.display="block";
    } 
    else{
        product.style.display="none";
    }
});
});