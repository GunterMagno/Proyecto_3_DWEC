// ========================================
// VARIABLES GLOBALES Y ESTADO
// ========================================
let carrito = [];

// ========================================
// ELEMENTOS DEL DOM
// ========================================
const formularioProducto = document.getElementById('productForm');
const inputNombre = document.getElementById('productName');
const inputPrecio = document.getElementById('productPrice');
const inputCantidad = document.getElementById('productQuantity');

const errorNombre = document.getElementById('nameError');
const errorPrecio = document.getElementById('priceError');
const errorCantidad = document.getElementById('quantityError');

const mensajeFormulario = document.getElementById('formMessage');
const listaCarrito = document.getElementById('cartList');
const totalArticulos = document.getElementById('totalItems');
const precioTotal = document.getElementById('totalPrice');

const botonVaciarCarrito = document.getElementById('clearCart');
const botonFinalizar = document.getElementById('checkoutBtn');

// ========================================
// INICIALIZACIÓN
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    cargarCarrito();
    adjuntarEventosFormulario();
    adjuntarEventosBotones();
});

// ========================================
// VALIDACIONES EN TIEMPO REAL
// ========================================
function adjuntarEventosFormulario() {
    inputNombre.addEventListener('input', () => {
        validarNombre();
    });

    inputPrecio.addEventListener('input', () => {
        validarPrecio();
    });

    inputCantidad.addEventListener('input', () => {
        validarCantidad();
    });

    formularioProducto.addEventListener('submit', manejarEnvioFormulario);
}

// ========================================
// FUNCIONES DE VALIDACIÓN
// ========================================
function validarNombre() {
    const valor = inputNombre.value.trim();
    
    if (valor === '') {
        mostrarErrorCampo(inputNombre, errorNombre, 'El nombre es obligatorio');
        return false;
    } else if (valor.length < 3) {
        mostrarErrorCampo(inputNombre, errorNombre, 'Mínimo 3 caracteres');
        return false;
    } else if (valor.length > 50) {
        mostrarErrorCampo(inputNombre, errorNombre, 'Máximo 50 caracteres');
        return false;
    } else {
        limpiarErrorCampo(inputNombre, errorNombre);
        return true;
    }
}

function validarPrecio() {
    const valor = Number(inputPrecio.value);
    
    if (inputPrecio.value === '') {
        mostrarErrorCampo(inputPrecio, errorPrecio, 'El precio es obligatorio');
        return false;
    } else if (isNaN(valor) || valor <= 0) {
        mostrarErrorCampo(inputPrecio, errorPrecio, 'Precio debe ser mayor que 0');
        return false;
    } else if (valor > 999999) {
        mostrarErrorCampo(inputPrecio, errorPrecio, 'Precio demasiado alto');
        return false;
    } else {
        limpiarErrorCampo(inputPrecio, errorPrecio);
        return true;
    }
}

function validarCantidad() {
    const valor = Number(inputCantidad.value);
    
    if (inputCantidad.value === '') {
        mostrarErrorCampo(inputCantidad, errorCantidad, 'La cantidad es obligatoria');
        return false;
    } else if (isNaN(valor) || valor < 1 || !Number.isInteger(valor)) {
        mostrarErrorCampo(inputCantidad, errorCantidad, 'Cantidad mínima: 1 unidad');
        return false;
    } else if (valor > 999) {
        mostrarErrorCampo(inputCantidad, errorCantidad, 'Cantidad máxima: 999 unidades');
        return false;
    } else {
        limpiarErrorCampo(inputCantidad, errorCantidad);
        return true;
    }
}

function mostrarErrorCampo(input, elementoError, mensaje) {
    input.classList.add('invalid');
    input.classList.remove('valid');
    elementoError.textContent = mensaje;
}

function limpiarErrorCampo(input, elementoError) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    elementoError.textContent = '';
}

// ========================================
// MANEJO DEL FORMULARIO
// ========================================
function manejarEnvioFormulario(e) {
    e.preventDefault();
    
    const nombreValido = validarNombre();
    const precioValido = validarPrecio();
    const cantidadValida = validarCantidad();
    
    if (!nombreValido || !precioValido || !cantidadValida) {
        mostrarMensaje('Por favor, corrige los errores del formulario', 'error');
        return;
    }
    
    const producto = {
        id: Date.now(),
        nombre: inputNombre.value.trim(),
        precio: Number(inputPrecio.value),
        cantidad: Number(inputCantidad.value)
    };
    
    agregarProducto(producto);
    
    formularioProducto.reset();
    inputNombre.classList.remove('valid');
    inputPrecio.classList.remove('valid');
    inputCantidad.classList.remove('valid');
    
    mostrarMensaje(`✅ "${producto.nombre}" añadido al carrito`, 'success');
}

// ========================================
// GESTIÓN DEL CARRITO
// ========================================
function agregarProducto(producto) {
    carrito.push(producto);
    guardarCarrito();
    renderizarCarrito();
}

function eliminarProducto(id) {
    const producto = carrito.find(p => p.id === id);
    carrito = carrito.filter(p => p.id !== id);
    guardarCarrito();
    renderizarCarrito();
    mostrarMensaje(`🗑️ "${producto.nombre}" eliminado del carrito`, 'info');
}

function actualizarCantidad(id, nuevaCantidad) {
    if (nuevaCantidad < 1) {
        eliminarProducto(id);
        return;
    }
    
    const producto = carrito.find(p => p.id === id);
    if (producto) {
        producto.cantidad = nuevaCantidad;
        guardarCarrito();
        renderizarCarrito();
    }
}

function vaciarCarrito() {
    if (carrito.length === 0) {
        mostrarMensaje('El carrito ya está vacío', 'info');
        return;
    }
    
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
        carrito = [];
        guardarCarrito();
        renderizarCarrito();
        mostrarMensaje('🗑️ Carrito vaciado correctamente', 'info');
    }
}

function finalizarCompra() {
    if (carrito.length === 0) {
        mostrarMensaje('El carrito está vacío. Añade productos primero', 'error');
        return;
    }
    
    const total = calcularTotal();
    const conteoArticulos = carrito.reduce((suma, p) => suma + p.cantidad, 0);
    
    if (confirm(`¿Finalizar compra?\n\nProductos: ${conteoArticulos}\nTotal: ${total.toFixed(2)} €`)) {
        mostrarMensaje(`✅ ¡Compra realizada! Total: ${total.toFixed(2)} €`, 'success');
        carrito = [];
        guardarCarrito();
        renderizarCarrito();
    }
}

// ========================================
// RENDERIZADO DEL CARRITO
// ========================================
function renderizarCarrito() {
    listaCarrito.innerHTML = '';
    
    if (carrito.length === 0) {
        renderizarCarritoVacio();
        actualizarResumen(0, 0);
        return;
    }
    
    carrito.forEach(producto => {
        const li = crearElementoCarrito(producto);
        listaCarrito.appendChild(li);
    });
    
    const total = calcularTotal();
    const conteoArticulos = carrito.reduce((suma, p) => suma + p.cantidad, 0);
    actualizarResumen(conteoArticulos, total);
}

function crearElementoCarrito(producto) {
    const li = document.createElement('li');
    li.className = 'cart-item';
    li.dataset.id = producto.id;
    
    const infoArticulo = document.createElement('span');
    infoArticulo.className = 'item-info';
    
    const nombreArticulo = document.createElement('strong');
    nombreArticulo.className = 'item-name';
    nombreArticulo.textContent = producto.nombre;
    
    const detallesArticulo = document.createElement('em');
    detallesArticulo.className = 'item-details';
    detallesArticulo.textContent = `${producto.precio.toFixed(2)} € × \${producto.cantidad} = \${(producto.precio * producto.cantidad).toFixed(2)} €`;
    
    infoArticulo.appendChild(nombreArticulo);
    infoArticulo.appendChild(document.createElement('br'));
    infoArticulo.appendChild(detallesArticulo);
    
    const accionesArticulo = document.createElement('span');
    accionesArticulo.className = 'item-actions';
    
    const controlCantidad = document.createElement('span');
    controlCantidad.className = 'quantity-control';
    
    const botonDisminuir = document.createElement('button');
    botonDisminuir.className = 'quantity-btn';
    botonDisminuir.textContent = '-';
    botonDisminuir.addEventListener('click', () => {
        actualizarCantidad(producto.id, producto.cantidad - 1);
    });
    
    const mostrarCantidad = document.createElement('span');
    mostrarCantidad.className = 'quantity-display';
    mostrarCantidad.textContent = producto.cantidad;
    
    const botonAumentar = document.createElement('button');
    botonAumentar.className = 'quantity-btn';
    botonAumentar.textContent = '+';
    botonAumentar.addEventListener('click', () => {
        actualizarCantidad(producto.id, producto.cantidad + 1);
    });
    
    controlCantidad.appendChild(botonDisminuir);
    controlCantidad.appendChild(mostrarCantidad);
    controlCantidad.appendChild(botonAumentar);
    
    const botonEliminar = document.createElement('button');
    botonEliminar.className = 'btn-remove';
    botonEliminar.textContent = 'X';
    botonEliminar.setAttribute('aria-label', 'Eliminar producto');
    botonEliminar.addEventListener('click', () => {
        eliminarProducto(producto.id);
    });
    
    accionesArticulo.appendChild(controlCantidad);
    accionesArticulo.appendChild(botonEliminar);
    
    li.appendChild(infoArticulo);
    li.appendChild(accionesArticulo);
    
    return li;
}

function renderizarCarritoVacio() {
    const liVacio = document.createElement('li');
    liVacio.className = 'empty-cart';
    
    const icono = document.createElement('span');
    icono.className = 'empty-cart-icon';
    icono.textContent = '🛒';
    
    const mensaje = document.createElement('p');
    mensaje.textContent = 'El carrito está vacío';
    
    liVacio.appendChild(icono);
    liVacio.appendChild(mensaje);
    
    listaCarrito.appendChild(liVacio);
}

function actualizarResumen(conteoArticulos, total) {
    totalArticulos.textContent = conteoArticulos;
    precioTotal.textContent = total.toFixed(2);
}

// ========================================
// CÁLCULOS
// ========================================
function calcularTotal() {
    return carrito.reduce((suma, producto) => suma + (producto.precio * producto.cantidad), 0);
}

// ========================================
// LOCAL STORAGE
// ========================================
function guardarCarrito() {
    localStorage.setItem('carritoCompras', JSON.stringify(carrito));
}

function cargarCarrito() {
    const guardado = localStorage.getItem('carritoCompras');
    
    if (guardado) {
        carrito = JSON.parse(guardado);
        renderizarCarrito();
        
        if (carrito.length > 0) {
            mostrarMensaje(`🔄 Carrito recuperado: ${carrito.length} producto(s)`, 'info');
        }
    }
}

// ========================================
// MENSAJES DINÁMICOS
// ========================================
function mostrarMensaje(texto, tipo = 'info') {
    mensajeFormulario.textContent = texto;
    mensajeFormulario.className = `message ${tipo} show`;
    
    setTimeout(() => {
        mensajeFormulario.classList.remove('show');
    }, 3000);
}

// ========================================
// EVENTOS DE BOTONES
// ========================================
function adjuntarEventosBotones() {
    botonVaciarCarrito.addEventListener('click', vaciarCarrito);
    botonFinalizar.addEventListener('click', finalizarCompra);
}

// ========================================
// ATAJOS DE TECLADO
// ========================================
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        formularioProducto.reset();
        mostrarMensaje('📝 Formulario limpiado', 'info');
    }
    
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        formularioProducto.dispatchEvent(new Event('submit'));
    }
});

// ========================================
// CONSOLA DE DESARROLLO
// ========================================
console.log('Carrito de Compra - Sistema iniciado');
