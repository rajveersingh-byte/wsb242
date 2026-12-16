let DeigitalClock = () => {
    let date = new Date();

    let hos = document.getElementById('hours');
    let min = document.getElementById('minutes');
    let sec = document.getElementById('seconds');
    let apm = document.getElementById('period');

    let hours = date.getHours();

    let AMPM = hours >= 12 ? 'PM' : 'AM';

    if(hours>12){
         newHousr = hours - 12;
    }

    apm.innerHTML = AMPM

    hos.innerHTML = newHousr;
    min.innerHTML = date.getMinutes();
    sec.innerHTML = date.getSeconds();
}

setInterval(DeigitalClock, 1000)