function closePopup(){
    const popup = document.getElementById("welcomePopup");
    popup.style.opacity = "0";
    popup.style.transition = "0.5s";
    setTimeout(()=>{
        popup.style.display = "none";
    },500);
}

/* Hiệu ứng xuất hiện khi cuộn */
const cards = document.querySelectorAll(".memory-card");

function showOnScroll(){
    const trigger = window.innerHeight * 0.85;

    cards.forEach((card, index)=>{
    const top = card.getBoundingClientRect().top;

    if(top < trigger){
        setTimeout(()=>{
            card.classList.add("active");
        }, index * 200); // mỗi card trễ 200ms
    }
});

}

window.addEventListener("scroll", showOnScroll);
window.addEventListener("load", showOnScroll);
// ripple effect
const btn = document.querySelector(".ripple-btn");

btn.addEventListener("click", function(e){
    let circle = document.createElement("span");
    let size = Math.max(this.clientWidth, this.clientHeight);
    circle.style.width = circle.style.height = size + "px";
    circle.style.left = e.offsetX - size/2 + "px";
    circle.style.top = e.offsetY - size/2 + "px";
    this.appendChild(circle);

    setTimeout(()=>{
        circle.remove();
    },600);
});
window.addEventListener("scroll", function(){
    let scroll = window.scrollY;
    document.body.style.backgroundPositionY = scroll * 0.3 + "px";
});
