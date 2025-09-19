// Variables globales básicas
let token = localStorage.getItem('token');
const API_URL = 'http://localhost:3900/api';

// Mostrar/ocultar secciones
function mostrarAuth() {
    document.getElementById('auth-section').classList.remove('oculto');
    document.getElementById('main-section').classList.add('oculto');
}

function mostrarMain() {
    document.getElementById('auth-section').classList.add('oculto');
    document.getElementById('main-section').classList.remove('oculto');
    cargarPublicaciones();
}

// Cambiar entre login y registro
function showLogin() {
    document.getElementById('login-tab').classList.add('active');
    document.getElementById('register-tab').classList.remove('active');
    document.getElementById('login-form-container').classList.add('active');
    document.getElementById('register-form-container').classList.remove('active');
}

function showRegister() {
    document.getElementById('register-tab').classList.add('active');
    document.getElementById('login-tab').classList.remove('active');
    document.getElementById('register-form-container').classList.add('active');
    document.getElementById('login-form-container').classList.remove('active');
}

// Mostrar notificaciones
function mostrarNotificacion(mensaje, tipo = 'info') {
    const notif = document.getElementById('notification');
    const texto = document.getElementById('notification-text');
    
    texto.textContent = mensaje;
    notif.className = `notification ${tipo}`;
    notif.classList.remove('oculto');
    
    setTimeout(() => {
        notif.classList.add('oculto');
    }, 3000);
}

// Inicialización cuando carga la página
document.addEventListener('DOMContentLoaded', function() {
    if (token) {
        verificarToken();
    } else {
        mostrarAuth();
    }
    
    // Event listeners básicos
    document.getElementById('login-form').addEventListener('submit', manejarLogin);
    document.getElementById('register-form').addEventListener('submit', manejarRegistro);
    document.getElementById('logout-btn').addEventListener('click', cerrarSesion);
    document.getElementById('post-form').addEventListener('submit', crearPublicacion);
    document.getElementById('search-btn').addEventListener('click', buscarUsuarios);
    
    // Event listeners para imágenes
    document.getElementById('post-image').addEventListener('change', manejarVistaPrevia);
    document.getElementById('remove-image').addEventListener('click', quitarImagen);
    
    document.getElementById('close-notification').addEventListener('click', () => {
        document.getElementById('notification').classList.add('oculto');
    });
});

// Verificar si el token es válido
async function verificarToken() {
    try {
        const response = await fetch(`${API_URL}/user/profile`, {
            headers: { 'Authorization': token }
        });
        const data = await response.json();
        
        if (data.status === 'success') {
            document.getElementById('user-name').textContent = data.user.name;
            mostrarMain();
        } else {
            cerrarSesion();
        }
    } catch (error) {
        cerrarSesion();
    }
}

// Manejo del login
async function manejarLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    try {
        const response = await fetch(`${API_URL}/user/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.status === 'success') {
            token = data.token;
            localStorage.setItem('token', token);
            mostrarNotificacion('Login exitoso', 'success');
            verificarToken();
        } else {
            mostrarNotificacion('Error: ' + data.message, 'error');
        }
    } catch (error) {
        mostrarNotificacion('Error de conexión', 'error');
    }
}

// Manejo del registro
async function manejarRegistro(e) {
    e.preventDefault();
    
    const name = document.getElementById('register-name').value;
    const nick = document.getElementById('register-nick').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const bio = document.getElementById('register-bio').value;
    
    try {
        const response = await fetch(`${API_URL}/user/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, nick, email, password, bio })
        });
        
        const data = await response.json();
        
        if (data.status === 'success') {
            mostrarNotificacion('Registro exitoso. Ahora puedes iniciar sesión', 'success');
            document.getElementById('register-form').reset();
            showLogin();
        } else {
            mostrarNotificacion('Error: ' + data.message, 'error');
        }
    } catch (error) {
        mostrarNotificacion('Error de conexión', 'error');
    }
}

// Cerrar sesión
function cerrarSesion() {
    localStorage.removeItem('token');
    token = null;
    mostrarAuth();
    mostrarNotificacion('Sesión cerrada', 'info');
}

// Función para mostrar la vista previa de imagen
function manejarVistaPrevia(event) {
    const file = event.target.files[0];
    const previewContainer = document.getElementById('image-preview');
    const removeBtn = document.getElementById('remove-image');
    
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewContainer.innerHTML = `<img src="${e.target.result}" alt="Vista previa" style="max-width: 200px; border-radius: 8px;">`;
            previewContainer.classList.remove('oculto');
            removeBtn.classList.remove('oculto');
        };
        reader.readAsDataURL(file);
    }
}

// Función para quitar imagen
function quitarImagen() {
    document.getElementById('post-image').value = '';
    document.getElementById('image-preview').innerHTML = '';
    document.getElementById('image-preview').classList.add('oculto');
    document.getElementById('remove-image').classList.add('oculto');
}

// Crear publicación con imagen
async function crearPublicacion(e) {
    e.preventDefault();
    
    const texto = document.getElementById('post-text').value.trim();
    const imageFile = document.getElementById('post-image').files[0];
    
    if (!texto) {
        mostrarNotificacion('Escribe algo para publicar', 'warning');
        return;
    }
    
    try {
        const formData = new FormData();
        formData.append('text', texto);
        if (imageFile) {
            formData.append('file0', imageFile);
        }
        
        const response = await fetch(`${API_URL}/publication/save`, {
            method: 'POST',
            headers: {
                'Authorization': token
            },
            body: formData
        });
        
        const data = await response.json();
        
        if (data.status === 'success') {
            mostrarNotificacion('Publicación creada', 'success');
            document.getElementById('post-text').value = '';
            quitarImagen();
            cargarPublicaciones();
        } else {
            mostrarNotificacion('Error: ' + data.message, 'error');
        }
    } catch (error) {
        mostrarNotificacion('Error al crear publicación', 'error');
    }
}

// Cargar publicaciones
async function cargarPublicaciones() {
    try {
        const response = await fetch(`${API_URL}/publication/list/1`, {
            headers: { 'Authorization': token }
        });
        
        const data = await response.json();
        
        if (data.status === 'success') {
            mostrarPublicaciones(data.publications);
        } else {
            mostrarNotificacion('Error al cargar publicaciones', 'error');
        }
    } catch (error) {
        mostrarNotificacion('Error de conexión al cargar publicaciones', 'error');
    }
}

// Mostrar publicaciones en el DOM
function mostrarPublicaciones(publicaciones) {
    const contenedor = document.getElementById('posts-container');
    contenedor.innerHTML = '';
    
    if (publicaciones.length === 0) {
        contenedor.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">No hay publicaciones aún</p>';
        return;
    }
    
    publicaciones.forEach(pub => {
        const div = document.createElement('div');
        div.className = 'post';
        
        // Generar HTML para imagen si existe
        let imageHtml = '';
        if (pub.file) {
            imageHtml = `<div class="post-image"><img src="${API_URL}/publication/media/${pub.file}" alt="Imagen de publicación"></div>`;
        }
        
        div.innerHTML = `
            <div class="post-header">
                <div class="post-user">
                    <span class="user-name">${pub.user.name}</span>
                    <span class="user-nick">@${pub.user.nick}</span>
                </div>
                <span class="post-date">${new Date(pub.created_at).toLocaleString()}</span>
            </div>
            <div class="post-content">
                <div class="post-text">${pub.text}</div>
                ${imageHtml}
            </div>
        `;
        contenedor.appendChild(div);
    });
}

// Buscar usuarios
async function buscarUsuarios() {
    const termino = document.getElementById('search-input').value.trim();
    
    if (!termino) {
        mostrarNotificacion('Escribe algo para buscar', 'warning');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/user/list/1?search=${termino}`, {
            headers: { 'Authorization': token }
        });
        
        const data = await response.json();
        
        if (data.status === 'success') {
            mostrarResultadosBusqueda(data.users);
        } else {
            mostrarNotificacion('Error al buscar usuarios', 'error');
        }
    } catch (error) {
        mostrarNotificacion('Error de conexión en la búsqueda', 'error');
    }
}

// Mostrar resultados de búsqueda
function mostrarResultadosBusqueda(usuarios) {
    const contenedor = document.getElementById('search-results');
    contenedor.innerHTML = '';
    
    if (usuarios.length === 0) {
        contenedor.innerHTML = '<p style="text-align: center; color: #666; padding: 10px;">No se encontraron usuarios</p>';
        return;
    }
    
    usuarios.forEach(usuario => {
        const div = document.createElement('div');
        div.className = 'user-result';
        div.innerHTML = `
            <div class="user-info">
                <div class="name">${usuario.name}</div>
                <div class="nick">@${usuario.nick}</div>
            </div>
            <button class="follow-btn" onclick="seguirUsuario('${usuario._id}')">Seguir</button>
        `;
        contenedor.appendChild(div);
    });
}

// Seguir usuario
async function seguirUsuario(userId) {
    try {
        const response = await fetch(`${API_URL}/follow/save`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
            },
            body: JSON.stringify({ followed: userId })
        });
        
        const data = await response.json();
        
        if (data.status === 'success') {
            mostrarNotificacion('Ahora sigues a este usuario', 'success');
        } else {
            mostrarNotificacion('Error: ' + data.message, 'error');
        }
    } catch (error) {
        mostrarNotificacion('Error al seguir usuario', 'error');
    }
}