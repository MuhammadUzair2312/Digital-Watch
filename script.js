function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const ampm = hours >= 12 ? 'PM' : 'AM';

    //convert to 12-hour format
    hours = hours % 12 || 12;

    //Add leading zeros
    const h = String(hours).padStart(2, '0');
    const m = String(minutes).padStart(2, '0');
    const s = String(seconds).padStart(2, '0');

    
    const time = `${h}:${m}:${s} ${ampm}`;
    document.getElementById('clock').textContent = time;
}

//Initial call
updateClock();

//Update every second
setInterval(updateClock, 1000);