// register.js - Validación de formulario y envío a register.php vía fetch

(function(){
    'use strict';

    const form = document.getElementById('registerForm');
    if (!form) return;

    function showMessage(text, type = 'error'){
        // elimina mensaje previo
        let prev = document.getElementById('registerMessage');
        if (prev) prev.remove();

        const div = document.createElement('div');
        div.id = 'registerMessage';
        div.textContent = text;
        div.style.marginTop = '12px';
        div.style.padding = '8px';
        div.style.borderRadius = '4px';
        if (type === 'error'){
            div.style.background = '#ffe6e6';
            div.style.color = '#900';
            div.style.border = '1px solid #f5c2c2';
        } else {
            div.style.background = '#e6ffea';
            div.style.color = '#064';
            div.style.border = '1px solid #bfe5c6';
        }

        form.appendChild(div);
    }

    function validate(values){
        const errors = [];
    const username = values.usuario?.trim() || '';
    const password = values.contrasena || '';
        const confirm = values.confirmar || '';

        if (!username) errors.push('El usuario es obligatorio.');
    else if (username.length < 3) errors.push('El usuario debe tener al menos 3 caracteres.');
        else if (/\s/.test(username)) errors.push('El usuario no puede contener espacios.');

        if (!password) errors.push('La contraseña es obligatoria.');
        else if (password.length < 6) errors.push('La contraseña debe tener al menos 6 caracteres.');

        if (password !== confirm) errors.push('Las contraseñas no coinciden.');

        return errors;
    }

    form.addEventListener('submit', function(ev){
        ev.preventDefault();

        const formData = new FormData(form);
        const values = Object.fromEntries(formData.entries());

        const errors = validate(values);
        if (errors.length){
            showMessage(errors.join(' '), 'error');
            return;
        }

        // Deshabilitar el formulario mientras se envía
        const submit = form.querySelector('input[type="submit"]');
        submit.disabled = true;
        submit.value = 'Registrando...';

        // Preparar payload
    const payload = new URLSearchParams();
    payload.append('usuario', values.usuario.trim());
    payload.append('contrasena', values.contrasena);

        fetch('register.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: payload.toString()
        })
        .then(async res => {
            const text = await res.text();
            if (!res.ok) throw new Error(text || res.statusText);
            return text;
        })
        .then(body => {
            // Asumimos que register.php devuelve JSON o texto simple indicando éxito
            try{
                const json = JSON.parse(body);
                if (json.success){
                    showMessage(json.message || 'Registro completado. Redirigiendo...', 'success');
                    setTimeout(()=> window.location.href = 'login.html', 1500);
                } else {
                    showMessage(json.message || 'Error en el registro');
                }
            }catch(e){
                // no JSON -> mostrar body
                showMessage(body || 'Registro completado. Redirigiendo...', 'success');
                setTimeout(()=> window.location.href = 'login.html', 1500);
            }
        })
        .catch(err => {
            showMessage('Error: ' + err.message);
        })
        .finally(()=>{
            submit.disabled = false;
            submit.value = 'Registrarse';
        });
    });

})();
