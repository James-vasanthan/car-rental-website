function bookNow() {
    alert("Booking feature coming soon!");
}
function validateForm() {
    let mobile = document.getElementById("mobile").value;

    if (mobile.length !== 10) {
        alert("Please enter a valid 10-digit mobile number");
        return false;
    }

    alert("Details submitted successfully!");

    // Redirect to Cars page
    window.location.href = "details.html";

    return false; // prevent actual form submission
}
function bookCar(carName) {
    // Store selected car temporarily
    sessionStorage.setItem('selectedCar', carName);

    // Redirect to booking form
    window.location.href = 'booking.html';
}

// Pre-fill selected car on form page
window.onload = function() {
    let carField = document.getElementById('car');
    if(carField) {
        let selectedCar = sessionStorage.getItem('selectedCar');
        if(selectedCar) {
            carField.value = selectedCar;
        }
    }
}
function submitBooking() {
    let name = document.getElementById('name').value;
    let car = document.getElementById('car').value;
    let days = document.getElementById('days').value;

    if(name && car && days) {
        alert(`Booking Confirmed!\nName: ${name}\nCar: ${car}\nDays: ${days}`);
        window.location.href = 'details.html'; // redirect back to Cars page
        return false; // prevent form from refreshing
    } else {
        alert("Please fill all fields.");
        return false;
    }
}



