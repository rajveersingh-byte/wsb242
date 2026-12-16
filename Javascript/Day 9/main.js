let bar = document.getElementById('bar');
let cros = document.getElementById('cros');
let Sidbar = document.querySelector('.sidbar');


bar.addEventListener('click', () =>{
    Sidbar.classList.add('open')
} )

cros.addEventListener('click', () =>{
   Sidbar.classList.remove('open')
} )