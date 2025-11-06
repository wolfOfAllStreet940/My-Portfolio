let menu = document.querySelector('#fa-bars');
let navbar = document.querySelector('.navbar');
const Bars = document.getElementById('#fa-bars')

menu.onclick = () => {
    menu.classList.toggle('#fa-bars');
    navbar.classList.toggle('active');
    Bars.style.color = '#fff'
}
window.onscroll = () => {
    menu.classList.remove('#fa-bars');
    navbar.classList.remove('active');
}
window.addEventListener('scroll', () =>{
    Header.classList.toggle('shadow', window.scrollY > 0);
});
const sr = ScrollReveal({
    distance:  '60px',
    duration: 2500,
    delay:400,
    reset: true
})
sr.reveal('.home-text',{delay:200, origin:'top'})
sr.reveal('.home-img',{delay:400, origin:'top'})
sr.reveal('.about-title, .about-text, .heading,.box, input,textarea',{delay:400, origin:'top'})