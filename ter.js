const ticketPrice = 250;


function selectMovie(movieName) {

    document.getElementById("movie").value = movieName;

    document.getElementById("booking").scrollIntoView();

}


function calculateTotal() {

    const quantity = Number(document.getElementById("quantity").value);

    const total = quantity * ticketPrice;

    document.getElementById("total").innerHTML = total;

}

function getBookings() {

    const bookings = localStorage.getItem("cinebookBookings");

    if (bookings == null) {

        return [];

    }

    return JSON.parse(bookings);

}

function saveBookings(bookings) {

    localStorage.setItem("cinebookBookings", JSON.stringify(bookings));

}

document.getElementById("bookingForm").onsubmit = function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const movie = document.getElementById("movie").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const tickets = Number(document.getElementById("quantity").value);

    if (name == "" || email == "" || movie == "" ||
        date == "" || time == "") {

        alert("Please complete all information!");

    }

    else if (tickets < 1 || tickets > 10) {

        alert("Please enter 1 to 10 tickets!");

    }

    else {

    
        const total = tickets * ticketPrice;

      
        const booking = {

            id: "CB" + Date.now(),
            name: name,
            email: email,
            movie: movie,
            date: date,
            time: time,
            tickets: tickets,
            total: total,
            status: "Confirmed"

        };

      
        const bookings = getBookings();

       
        bookings.push(booking);

        saveBookings(bookings);

        alert("Booking Successful!");

        document.getElementById("message").innerHTML =
            "Your Booking ID is: " + booking.id;

  
        document.getElementById("bookingForm").reset();

        document.getElementById("total").innerHTML = ticketPrice;

    
        displayBookings();

    }

};


function displayBookings() {

    const bookings = getBookings();

    const list = document.getElementById("bookingList");

    list.innerHTML = "";

    for (const booking of bookings) {

        const row = document.createElement("tr");

        const values = [
            booking.id,
            booking.name,
            booking.movie,
            booking.date + " " + booking.time,
            booking.tickets,
            "₱" + booking.total,
            booking.status
        ];

        for (const value of values) {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        }

        const actionCell = document.createElement("td");

        if (booking.status == "Confirmed") {

            const cancelButton = document.createElement("button");

            cancelButton.textContent = "Cancel";

            cancelButton.onclick = function() {

                cancelBooking(booking.id);

            };

            actionCell.appendChild(cancelButton);

        }

        else {

            actionCell.textContent = "Cancelled";

        }

        row.appendChild(actionCell);

        list.appendChild(row);

    }

}



function cancelBooking(id) {

    const answer = confirm("Do you want to cancel this booking?");

    if (answer == true) {

        const bookings = getBookings();

        for (const booking of bookings) {

            if (booking.id == id) {

                booking.status = "Cancelled";

            }

        }

        saveBookings(bookings);

        displayBookings();

        alert("Booking cancelled successfully!");

    }

}


displayBookings();
