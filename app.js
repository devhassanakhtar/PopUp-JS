const btn = document.querySelector('.btn');
const popup = document.querySelector('.popup_body');

function showPopup() {

    popup.classList.add('open_popup')
}

function closePopup() {
    popup.classList.remove('open_popup')
}