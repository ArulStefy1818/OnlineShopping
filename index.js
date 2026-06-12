console.log("Index JS Loaded");

// =========================
// MOBILE MENU
// =========================

const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");
const mobileMenu = document.querySelector(".mobile-menu");

if(menuBtn && mobileMenu){

    menuBtn.addEventListener("click", () => {
        mobileMenu.classList.add("active");
    });

}

if(closeBtn && mobileMenu){

    closeBtn.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
    });

}

// =========================
// MOBILE DROPDOWN
// =========================

const dropdownBtn = document.querySelector(".dropdown-btn");
const dropdown = document.querySelector(".dropdown");

if(dropdownBtn && dropdown){

    dropdownBtn.addEventListener("click", () => {
        dropdown.classList.toggle("active");
    });

}

// =========================
// HERO VIDEO SLIDER
// =========================

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let current = 0;

function changeSlide(index){

    slides.forEach(slide=>{
        slide.classList.remove("active");
    });

    dots.forEach(dot=>{
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");

    current = index;
}

if(slides.length > 0 && dots.length > 0){

    dots.forEach((dot,index)=>{

        dot.addEventListener("click",()=>{
            changeSlide(index);
        });

    });

    setInterval(()=>{

        current++;

        if(current >= slides.length){
            current = 0;
        }

        changeSlide(current);

    },5000);

}

// =========================
// ADD TO CART
// =========================

window.addToCart = function(name, price, image){

    let cart = JSON.parse(localStorage.getItem("cart"));

    if(!Array.isArray(cart)){
        cart = [];
    }

    let existing = cart.find(item => item.name === name);

    if(existing){
        existing.qty += 1;
    }else{
        cart.push({
            name: name,
            price: price,
            image: image,
            qty: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

     
}
// =========================
// CART COUNT
// =========================

function updateCartCount(){

    let cart = JSON.parse(localStorage.getItem("cart"));

    if(!Array.isArray(cart)){
        cart = [];
    }

    let total = 0;

    cart.forEach(item=>{
        total += item.qty;
    });

    let cartCount = document.getElementById("cart-count");

    if(cartCount){
        cartCount.textContent = total;
    }
}

// =========================
// SEARCH BAR
// =========================

const searchInput =
document.querySelector(".search-box input");

if(searchInput){

    searchInput.addEventListener("keyup",function(){

        let value =
        this.value.toLowerCase();

        let products =
        document.querySelectorAll(
            ".mobile-card,.fashion-card,.product-card"
        );

        products.forEach(product=>{

            let title =
            product.querySelector("h3")
            .innerText
            .toLowerCase();

            if(title.includes(value)){

                product.style.display="block";

            }else{

                product.style.display="none";

            }

        });

    });

}

document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
});

if(!localStorage.getItem("cart")){
    localStorage.setItem("cart", JSON.stringify([]));
}


AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});
