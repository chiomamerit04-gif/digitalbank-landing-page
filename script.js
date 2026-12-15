const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
    navigation.classList.toggle('open');

    const isOpen = navigation.classList.contains('open');

    document.body.classList.toggle('menu-open', isOpen);

    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');

    menuButton.querySelector('img').src = isOpen
        ? './images/icon-close.svg'
        : './images/icon-hamburger.svg';
});