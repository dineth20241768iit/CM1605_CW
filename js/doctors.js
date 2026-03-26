// Load doctor profiles from XML and display on doctors.html
function loadDoctors() {

    var container = document.getElementById('doctors_container');

    // Only run on doctors.html — container won't exist on other pages
    if (!container) {
        return;
    }

    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'data/doctors.xml', true);

    xhr.onload = function () {
        if (xhr.status === 200) {

            var xml = xhr.responseXML;
            var doctors = xml.getElementsByTagName('doctor');
            var html = '<div class="doctors_grid">';

            for (var i = 0; i < doctors.length; i++) {

                var name = doctors[i].getElementsByTagName('name')[0].textContent;
                var specialty = doctors[i].getElementsByTagName('specialty')[0].textContent;
                var image = doctors[i].getElementsByTagName('image')[0].textContent;
                var rating = doctors[i].getElementsByTagName('rating')[0].textContent;
                var available = doctors[i].getElementsByTagName('available')[0].textContent;

                html += '<div class="doctors_card">';
                html += '<img src="' + image + '" alt="' + name + '">';
                html += '<h3>' + name + '</h3>';
                html += '<p class="speciality">' + specialty + '</p>';
                html += '<p class="available">Available: ' + available + '</p>';
                html += '<p class="rating">' + rating + ' ★</p>';
                html += '<a href="booking.html" class="button_1">Book</a>';
                html += '</div>';
            }

            html += '</div>';
            container.innerHTML = html;
        }
    };

    xhr.send();
}

// Run when page loads
loadDoctors();

// Filter service cards by category — used on services.html
function filterServices(category) {

    var buttons = document.querySelectorAll('.filter_btn');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active_filter');
    }
    event.target.classList.add('active_filter');

    var cards = document.querySelectorAll('.service_card');
    for (var i = 0; i < cards.length; i++) {
        if (category === 'all') {
            cards[i].style.display = 'block';
        } else if (cards[i].getAttribute('data-category') === category) {
            cards[i].style.display = 'block';
        } else {
            cards[i].style.display = 'none';
        }
    }
}