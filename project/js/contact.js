 function toggleMenu() {
    const sideMenu = document.getElementById('side-menu');
    sideMenu.classList.toggle('active');
}


function handleContactSubmit(e) {
    e.preventDefault();
    alert("Thank you! Your message has been noted.");
}
