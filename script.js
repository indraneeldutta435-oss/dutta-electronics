const categories=[
["📱","Smartphones"],["💻","Laptops"],["📺","Smart TVs"],["❄️","Air Conditioners"],["🧊","Refrigerators"],["🧺","Washing Machines"],["⌚","Smartwatches"],["🎧","Audio Devices"],["📷","Cameras"],["🎮","Gaming Consoles"],["🖥️","Computer Accessories"],["🏠","Smart Home"]
];
const products=[
["📱","Apple iPhone 16 Pro","Apple","₹1,19,900"],["💻","Dell XPS Premium Laptop","Dell","₹1,24,990"],["⌚","Samsung Galaxy Watch","Samsung","₹29,999"],["🎧","JBL Premium Wireless Audio","JBL","₹9,999"],["📺","Sony Bravia 4K Smart TV","Sony","₹74,990"],["📷","Canon EOS Camera","Canon","₹64,990"],["🎮","PlayStation Gaming Console","Sony","₹54,990"],["🏠","Smart Home Hub Pro","Dutta Electronics","₹8,999"]
];
const catGrid=document.getElementById("categoryGrid");
categories.forEach(c=>catGrid.innerHTML+=`<div class="category"><span class="emoji">${c[0]}</span><span>${c[1]}</span></div>`);
const grid=document.getElementById("productGrid");
products.forEach((p,i)=>grid.innerHTML+=`<article class="product"><div class="product-image">${p[0]}</div><div class="product-info"><small>${p[2]}</small><h3>${p[1]}</h3><span class="price">${p[3]}</span><button class="add" data-index="${i}">Add +</button></div></article>`);
let cart=[];
function updateCart(){document.getElementById("cartCount").textContent=cart.length;const items=document.getElementById("cartItems");if(!cart.length){items.innerHTML="<p>Your cart is empty.</p>";document.getElementById("cartTotal").textContent="₹0";return}items.innerHTML=cart.map((p,i)=>`<div style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid #243b52"><span>${p[0]} ${p[1]}</span><b>${p[3]}</b></div>`).join("");document.getElementById("cartTotal").textContent="₹"+cart.reduce((s,p)=>s+parseInt(p[3].replace(/[₹,]/g,"")),0).toLocaleString("en-IN")}
document.querySelectorAll(".add").forEach(btn=>btn.onclick=()=>{cart.push(products[btn.dataset.index]);updateCart();});
document.getElementById("cartBtn").onclick=()=>document.getElementById("cartModal").classList.add("open");
document.getElementById("closeCart").onclick=()=>document.getElementById("cartModal").classList.remove("open");
document.getElementById("checkoutBtn").onclick=()=>alert("Checkout system can be connected to a real payment gateway in the next stage.");
document.getElementById("searchBtn").onclick=()=>{const q=document.getElementById("searchInput").value.toLowerCase();document.querySelectorAll(".product").forEach((el,i)=>el.style.display=products[i][1].toLowerCase().includes(q)||products[i][2].toLowerCase().includes(q)?"block":"none");document.getElementById("featured").scrollIntoView({behavior:"smooth"})};
document.getElementById("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("searchBtn").click()});
