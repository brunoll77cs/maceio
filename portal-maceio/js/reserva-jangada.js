const bookingForm = document.getElementById('bookingForm');
const bookingFeedback = document.getElementById('bookingFeedback');
const preferredDate = document.getElementById('date');

if (preferredDate) {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);
    preferredDate.min = localDate;
}

bookingForm.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!bookingForm.reportValidity()) {
        return;
    }

    bookingFeedback.hidden = false;
    bookingFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
