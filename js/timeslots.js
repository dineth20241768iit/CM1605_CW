// Time slots for each doctor
var doctorSlots = {
    dr_amal: ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM'],
    dr_kumara: ['8:30 AM', '10:30 AM', '1:00 PM', '3:00 PM'],
    dr_thilini: ['9:30 AM', '11:30 AM', '2:30 PM', '4:00 PM'],
    dr_onela: ['8:00 AM', '10:00 AM', '12:00 PM', '3:30 PM']
};

// Load time slots based on selected doctor
function loadTimeSlots() {

    var doctor = document.getElementById('doctor').value;
    var area = document.getElementById('timeslotsArea');

    // Clear existing slots
    area.innerHTML = '';

    if (doctor === '') {
        area.innerHTML = '<p class="slot_placeholder">Please select a doctor first.</p>';
        return;
    }

    var slots = doctorSlots[doctor];

    // Create a radio button for each slot
    for (var i = 0; i < slots.length; i++) {
        var label = document.createElement('label');
        label.style.marginRight = '16px';

        var radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'timeslot';
        radio.value = slots[i];
        radio.style.marginRight = '6px';

        label.appendChild(radio);
        label.appendChild(document.createTextNode(slots[i]));
        area.appendChild(label);
    }
}