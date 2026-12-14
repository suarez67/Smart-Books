const formRegistro= document.getElementById ('form-registro');

if (formRegistro) {
    formRegistro.addEventListener ('submit', function(evento) {
evento.preventDefault();
    

    const usuario = document.getElementById ('reg-usuario').value;
    const correo = document.getElementById ('reg-correo').value;
    const password= document.getElementById ('reg-password').value;

    const datosUsuario = {
        usuario:usuario,
        correo:correo, 
        password:password,
    };

    localStorage.setItem('usuarioSmartBooks', JSON.stringify(datosUsuario));
    
    alert('¡Cuenta creada con exito! Ahora inicia secion');
    window.location.href = 'index.html';
});
}

const formLogin = document.getElementById ('form-login');

if(formLogin) {
    formLogin.addEventListener ('submit', function(evento) {
        evento.preventDefault();

        const usuarioIngresado = document.getElementById('login-usuario').value;
        const correoIngresado = document.getElementById('login-correo').value;
        const passwordIngresado = document.getElementById('login-password').value;
        
        const usuarioGuardado = JSON.parse(localStorage.getItem('usuarioSmartBooks'));
    
        if (!usuarioGuardado) {
            alert ('No hay ninguna cuenta registrada todavia. ! Crea una primero');
            return;
        }
        if (
            usuarioIngresado=== usuarioGuardado.usuario &&
            correoIngresado=== usuarioGuardado.correo &&
            passwordIngresado=== usuarioGuardado.password 
        ) {
            alert( 'Bienvenido a smart-books esperamos que lo disfrutes :3, ' + usuarioGuardado.usuario + '!');
            window.location.href = 'Paginaprincipal.html';
        } else {
                alert('usuario, correo o contraseña incorrectos. Intentar otra vez.');
        }
       });
}



