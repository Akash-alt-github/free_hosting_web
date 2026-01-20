let hambergur = document.querySelector('.ham-menu .fa-bars');
let cross = document.querySelector('.fa-x');
let navMenu = document.querySelector('.nav-items');

hambergur.addEventListener('click', () => {
    navMenu.style.left = "0%";
});

cross.addEventListener('click', () => {
    navMenu.style.left = "-100%";
})

// popup js
let popup = document.querySelector('#popup');
let closeIcon = document.querySelector('#popup .fa-x');

setTimeout(() => {

    popup.style.transform = "scale(1)";

}, 2500);

closeIcon.addEventListener('click', () => {
    popup.style.transform = "scale(0)";
})

// form validation

let form = document.querySelector('.popup-form form');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    let user = document.querySelector('#name');
    let email = document.querySelector('#email');
    let msg = document.querySelector('#msg');
    let showMsg = document.querySelector('#show-msg');

    if (user.value == "" || email.value == "" || msg.value == "") {
        showMsg.innerText = "Please fill all the fields..."

    }
    else {
        showMsg.style.color = "green";
        showMsg.innerText = "Your message sent successfully...";
        user.value = "";
        email.value = "";
        msg.value = "";
    }


})
