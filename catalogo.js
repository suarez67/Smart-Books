const fondoDinamico = document.getElementById('fondo-Dinamico');
const tarjetasLibros = document.querySelectorAll('.tarjeta-libro');

tarjetasLibros.forEach(function(tarjeta) {
    tarjeta.addEventListener('mouseover', function() {
        const fondo = tarjeta.getAttribute('data-fondo');
        if (fondo) {
            fondoDinamico.style.backgroundImage = `url(${fondo})`;
            fondoDinamico.style.opacity = '0.25';
        }
    });

    tarjeta.addEventListener('mouseout', function() {
        fondoDinamico.style.opacity = '0';
    });
});