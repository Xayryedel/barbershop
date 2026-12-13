const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1
});

const sections = document.querySelectorAll('.scroll');
sections.forEach(section => {
    observer.observe(section);
});

const burgerMenu = document.getElementById('burger-menu');
const navList = document.querySelector('.nav-list');
burgerMenu.addEventListener('click', function () {
    navList.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
});

const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', function (e) {
    let input = e.target.value.replace(/\D/g, '');
    if (input.length > 10) {
        input = input.slice(0, 10);
    }
    e.target.value = input.replace(/(\d{3})(\d{3})(\d{2})(\d{2})/, "+7 ($1) $2-$3-$4");
});

const bookingForm = document.getElementById('booking-form');
const bookingBtn = document.getElementById('booking-btn');
bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;
    if (name && phone && date && time && guests) {
        bookingBtn.textContent = 'Заявка отправлена';
        bookingBtn.disabled = true;
        setTimeout(() => {
            bookingBtn.textContent = 'Забронировать';
            bookingBtn.disabled = false;
            bookingForm.reset();
        }, 2000);
    } else {
        alert('Пожалуйста, заполните все поля');
    }
});
