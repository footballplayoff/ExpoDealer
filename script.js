function showTime() {
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();
}
showTime();
setInterval(function () {
	showTime();
}, 1000);

let products = JSON.parse(localStorage.getItem("products")) || [];

function goCheckout() {
  window.location.href = "checkout.html";


const desc = document.getElementById("desc").value;

const newProduct = {
  id: Date.now(),
  name,
  price,
  img,
  desc
};
  
  
function addProduct(){
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const img = preview.src;
  const desc = document.getElementById("desc").value; // new

  if(!name || !price || !img || !desc){
    alert("Fill all fields");
    return;
  }

  const newProduct = {
    id: Date.now(),
    name,
    price,
    img,
    desc   // store description
  };

  products.push(newProduct);
  localStorage.setItem("products", JSON.stringify(products));

  alert("Product Added!");
}  
  
}