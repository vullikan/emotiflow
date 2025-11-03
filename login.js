function cambiarIdioma(idioma) {
    const h2 = document.querySelector('.login h2');
    if (h2) h2.textContent = idioma === 'es' ? 'Iniciar sesión' : 'Login';

    // Buscar posibles campos de usuario/contraseña y actualizar placeholder si existen
    const userField = document.querySelector('input[name="username"]') || document.querySelector('input[name="usuario"]') || document.querySelector('input[name="User"]');
    const passField = document.querySelector('input[name="password"]') || document.querySelector('input[name="contrasena"]') || document.querySelector('input[name="contraseña"]') || document.querySelector('input[name="Password"]');
    const submit = document.querySelector('input[type="submit"]');

    if (idioma === 'es'){
        if (userField) userField.placeholder = 'Usuario';
        if (passField) passField.placeholder = 'Contraseña';
        if (submit) submit.value = 'Entrar';
    } else {
        if (userField) userField.placeholder = 'Username';
        if (passField) passField.placeholder = 'Password';
        if (submit) submit.value = 'Login';
    }
}