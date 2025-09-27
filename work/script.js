const links = document.querySelectorAll(".list-links li a");
const alllinks = document.querySelector(".list-links");
let chech_showmenu = false
links.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    links.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});
const togglesubmenu = (id) => {
  const targetsubmenu = document.querySelectorAll("." + id);
  targetsubmenu.forEach((item) => {
    item.classList.toggle("show");
  });
};
const toggleimage = (id,newsrc) => {
    const image_card = document.querySelector(".image-card1")
    const allimage_card1 = document.querySelectorAll(".circle-card")
    const image_circle = document.querySelector("."+id)
    allimage_card1.forEach((item)=>{
        item.src = "./images/circle.png"
    })
    image_circle.src = "./images/circle-red.png"
    image_card.style.backgroundImage = `url(${newsrc})`
};
const show_menu = ()=>{
    chech_showmenu = !chech_showmenu
    chech_showmenu? alllinks.style.display = "flex": alllinks.style.display = "none"
}