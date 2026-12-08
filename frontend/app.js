const API = 'http://localhost:3000'

const cargarProductos = async () => {
    try {
        const buscar = document.getElementById('buscar').value
        const categoria = document.getElementById('categoria').value

        const respuesta = await fetch(
            API + '/productos?buscar=' + encodeURIComponent(buscar)
            + '&categoria=' + encodeURIComponent(categoria)
        )

        if (!respuesta.ok) {
            throw new Error('Error al cargar productos')
        }

        const productos = await respuesta.json()
        const contenedor = document.getElementById('productos')

        contenedor.innerHTML = ''

        if (productos.length === 0) {
            contenedor.textContent = 'No se encontraron productos'
            return
        }

        productos.forEach(producto => {
            const tarjeta = document.createElement('div')
            tarjeta.className = 'producto'

            const imagen = document.createElement('img')
            imagen.src = producto.imagen
            imagen.alt = producto.nombre

            const enlace = document.createElement('a')
            enlace.href = 'detalle.html?id=' + producto._id

            const nombre = document.createElement('h3')
            nombre.textContent = producto.nombre

            enlace.appendChild(nombre)

            const precio = document.createElement('p')
            precio.className = 'precio'
            precio.textContent = 'RD$ ' + producto.precio.toLocaleString()

            const boton = document.createElement('button')
            boton.textContent = 'Agregar al carrito'
            boton.disabled = producto.stock === 0
            boton.onclick = () => agregarCarrito(producto)

            tarjeta.append(imagen, enlace, precio, boton)
            contenedor.appendChild(tarjeta)
        })

    } catch (error) {
        document.getElementById('productos').textContent =
            'No se pudieron cargar los productos'
    }
}

const agregarCarrito = producto => {
    const carrito = JSON.parse(localStorage.getItem('carrito') || '[]')

    const existe = carrito.find(item => item._id === producto._id)

    if (existe) {
        if (existe.cantidad >= producto.stock) {
            alert('No hay mas unidades disponibles')
            return
        }

        existe.cantidad++
    } else {
        carrito.push({
            ...producto,
            cantidad: 1
        })
    }

    localStorage.setItem('carrito', JSON.stringify(carrito))
    alert('Producto agregado al carrito')
}

const cerrarSesion = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('rol')
    localStorage.removeItem('nombre')

    window.location.href = 'index.html'
}

const cargarMenu = () => {
    const menu = document.getElementById('menu')
    const token = localStorage.getItem('token')
    const rol = localStorage.getItem('rol')

    menu.innerHTML = '<a href="index.html">Inicio</a>'

    if (!token) {
        menu.innerHTML += `
            <a href="carrito.html">Carrito</a>
            <a href="login.html">Iniciar sesion</a>
            <a href="registro.html">Registro</a>
        `
    } else {
        if (rol === 'admin') {
            menu.innerHTML += `
                <a href="admin.html">Administracion</a>
            `
        } else {
            menu.innerHTML += `
                <a href="carrito.html">Carrito</a>
                <a href="pedidos.html">Mis pedidos</a>
            `
        }

        const nombre = document.createElement('span')
        nombre.textContent = localStorage.getItem('nombre')
        menu.appendChild(nombre)

        const salir = document.createElement('a')
        salir.href = '#'
        salir.textContent = 'Cerrar sesion'
        salir.onclick = cerrarSesion

        menu.appendChild(salir)
    }
}

cargarMenu()

if (document.getElementById('productos')) {

    document.getElementById('buscar')
        .addEventListener('input', cargarProductos)

    document.getElementById('categoria')
        .addEventListener('change', cargarProductos)
}

const cargarDetalle = async () => {
    const id = new URLSearchParams(window.location.search).get('id')
    const contenedor = document.getElementById('detalle')

    try {
        const respuesta = await fetch(API + '/productos/' + id)

        if (!respuesta.ok) {
            throw new Error('Producto no encontrado')
        }

        const producto = await respuesta.json()

        const imagen = document.createElement('img')
        imagen.src = producto.imagen
        imagen.alt = producto.nombre

        const info = document.createElement('div')
        info.className = 'detalle-info'

        const nombre = document.createElement('h1')
        nombre.textContent = producto.nombre

        const descripcion = document.createElement('p')
        descripcion.textContent = producto.descripcion

        const precio = document.createElement('p')
        precio.className = 'precio'
        precio.textContent = 'RD$ ' + producto.precio.toLocaleString()

        const stock = document.createElement('p')
        stock.textContent = 'Unidades disponibles: ' + producto.stock

        const boton = document.createElement('button')
        boton.textContent = 'Agregar al carrito'
        boton.disabled = producto.stock === 0
        boton.onclick = () => agregarCarrito(producto)

        info.append(nombre, descripcion, precio, stock, boton)
        contenedor.append(imagen, info)

    } catch (error) {
        contenedor.textContent = 'No se pudo encontrar el producto'
    }
}

const mostrarCarrito = () => {
    const carrito = JSON.parse(localStorage.getItem('carrito') || '[]')
    const lista = document.getElementById('listaCarrito')

    lista.innerHTML = ''
    let total = 0

    if (carrito.length === 0) {
        lista.textContent = 'Tu carrito esta vacio'
    }

    carrito.forEach((producto, posicion) => {
        const subtotal = producto.precio * producto.cantidad
        total += subtotal

        const item = document.createElement('div')
        item.className = 'item-carrito'

        const imagen = document.createElement('img')
        imagen.src = producto.imagen
        imagen.alt = producto.nombre

        const info = document.createElement('div')
        info.className = 'info-carrito'

        const nombre = document.createElement('h3')
        nombre.textContent = producto.nombre

        const precio = document.createElement('p')
        precio.textContent = 'RD$ ' + producto.precio.toLocaleString()

        info.append(nombre, precio)

        const cantidad = document.createElement('input')
        cantidad.type = 'number'
        cantidad.min = 1
        cantidad.max = producto.stock
        cantidad.value = producto.cantidad

        cantidad.onchange = () => {
            cambiarCantidad(posicion, cantidad.value)
        }

        const monto = document.createElement('strong')
        monto.textContent = 'RD$ ' + subtotal.toLocaleString()

        const quitar = document.createElement('button')
        quitar.textContent = 'Quitar'
        quitar.className = 'btn-quitar'
        quitar.onclick = () => quitarProducto(posicion)

        item.append(imagen, info, cantidad, monto, quitar)
        lista.appendChild(item)
    })

    document.getElementById('total').textContent =
        'RD$ ' + total.toLocaleString()

    document.getElementById('comprar').disabled = carrito.length === 0
}

const cambiarCantidad = (posicion, valor) => {
    const carrito = JSON.parse(localStorage.getItem('carrito') || '[]')
    const cantidad = Number(valor)

    if (!Number.isInteger(cantidad) || cantidad < 1 ||
        cantidad > carrito[posicion].stock) {
        alert('Cantidad no disponible')
        mostrarCarrito()
        return
    }

    carrito[posicion].cantidad = cantidad

    localStorage.setItem('carrito', JSON.stringify(carrito))
    mostrarCarrito()
}

const quitarProducto = posicion => {
    const carrito = JSON.parse(localStorage.getItem('carrito') || '[]')

    carrito.splice(posicion, 1)

    localStorage.setItem('carrito', JSON.stringify(carrito))
    mostrarCarrito()
}

const realizarPedido = async () => {
    const token = localStorage.getItem('token')

    if (!token) {
        alert('Debes iniciar sesion')
        window.location.href = 'login.html'
        return
    }

    const carrito = JSON.parse(localStorage.getItem('carrito') || '[]')

    const items = carrito.map(producto => ({
        producto: producto._id,
        cantidad: producto.cantidad
    }))

    const boton = document.getElementById('comprar')
    boton.disabled = true

    try {
        const respuesta = await fetch(API + '/pedidos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + token
            },
            body: JSON.stringify({ items })
        })

        const datos = await respuesta.json()

        if (!respuesta.ok) {
            alert(datos.mensaje)
            return
        }

        localStorage.removeItem('carrito')
        alert('Pedido realizado correctamente')
        window.location.href = 'pedidos.html'

    } catch (error) {
        alert('Error al realizar el pedido')
    } finally {
        mostrarCarrito()
    }
}

if (document.getElementById('detalle')) {
    cargarDetalle()
}

if (document.getElementById('listaCarrito')) {
    mostrarCarrito()

    document.getElementById('comprar')
        .addEventListener('click', realizarPedido)
}

const registrarUsuario = async evento => {
    evento.preventDefault()

    const nombre = document.getElementById('nombre').value.trim()
    const email = document.getElementById('email').value.trim()
    const password = document.getElementById('password').value
    const mensaje = document.getElementById('mensaje')

    try {
        const respuesta = await fetch(API + '/auth/registro', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nombre, email, password })
        })

        const datos = await respuesta.json()

        if (!respuesta.ok) {
            mensaje.textContent = datos.mensaje
            return
        }

        alert('Cuenta creada correctamente')
        window.location.href = 'login.html'

    } catch (error) {
        mensaje.textContent = 'Error al registrar usuario'
    }
}

const iniciarSesion = async evento => {
    evento.preventDefault()

    const email = document.getElementById('email').value.trim()
    const password = document.getElementById('password').value
    const mensaje = document.getElementById('mensaje')

    try {
        const respuesta = await fetch(API + '/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        })

        const datos = await respuesta.json()

        if (!respuesta.ok) {
            mensaje.textContent = datos.mensaje
            return
        }

        localStorage.setItem('token', datos.token)
        localStorage.setItem('rol', datos.rol)
        localStorage.setItem('nombre', datos.nombre)

        if (datos.rol === 'admin') {
            window.location.href = 'admin.html'
        } else {
            window.location.href = 'index.html'
        }

    } catch (error) {
        mensaje.textContent = 'Error al iniciar sesion'
    }
}

if (document.getElementById('formRegistro')) {
    document.getElementById('formRegistro')
        .addEventListener('submit', registrarUsuario)
}

if (document.getElementById('formLogin')) {
    document.getElementById('formLogin')
        .addEventListener('submit', iniciarSesion)
}

document.addEventListener('DOMContentLoaded', () => {
    cargarMenu()

    if (document.getElementById('productos')) {
        cargarProductos()
    }
})


const cargarMisPedidos = async () => {
    const token = localStorage.getItem('token')
    const rol = localStorage.getItem('rol')
    const lista = document.getElementById('listaPedidos')

    if (!token) {
        window.location.href = 'login.html'
        return
    }

    if (rol !== 'cliente') {
        window.location.href = 'index.html'
        return
    }

    try {
        const respuesta = await fetch(API + '/pedidos/mis-pedidos', {
            headers: {
                Authorization: 'Bearer ' + token
            }
        })

        if (respuesta.status === 401) {
            cerrarSesion()
            return
        }

        if (!respuesta.ok) {
            throw new Error('Error al consultar pedidos')
        }

        const pedidos = await respuesta.json()

        lista.innerHTML = ''

        if (pedidos.length === 0) {
            lista.textContent = 'Todavia no tienes pedidos'
            return
        }

        pedidos.forEach(pedido => {
            const tarjeta = document.createElement('div')
            tarjeta.className = 'pedido'

            const titulo = document.createElement('h3')
            titulo.textContent = 'Pedido #' + pedido._id.slice(-6)

            const fecha = document.createElement('p')
            fecha.textContent = 'Fecha: ' +
                new Date(pedido.fecha).toLocaleString('es-DO')

            const estado = document.createElement('span')
            estado.className = 'estado ' + pedido.estado
            estado.textContent = pedido.estado

            const productos = document.createElement('ul')

            pedido.items.forEach(item => {
                const fila = document.createElement('li')
                fila.textContent = item.nombre + ' x' + item.cantidad
                    + ' - RD$ ' + (item.precio * item.cantidad).toLocaleString()

                productos.appendChild(fila)
            })

            const total = document.createElement('strong')
            total.textContent = 'Total: RD$ ' + pedido.total.toLocaleString()

            tarjeta.append(titulo, fecha, estado, productos, total)
            lista.appendChild(tarjeta)
        })

    } catch (error) {
        lista.textContent = 'No se pudieron cargar los pedidos'
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('listaPedidos')) {
        cargarMisPedidos()
    }
})


const cargarInventario = async () => {
    const tabla = document.getElementById('tablaProductos')

    try {
        const respuesta = await fetch(API + '/productos')

        if (!respuesta.ok) {
            throw new Error()
        }

        const productos = await respuesta.json()
        tabla.innerHTML = ''

        productos.forEach(producto => {
            const fila = document.createElement('tr')

            const foto = document.createElement('td')
            const imagen = document.createElement('img')

            imagen.src = producto.imagen
            imagen.alt = producto.nombre
            foto.appendChild(imagen)
            fila.appendChild(foto)

            const datos = [
                producto.nombre,
                producto.categoria,
                'RD$ ' + producto.precio.toLocaleString(),
                producto.stock
            ]

            datos.forEach(valor => {
                const celda = document.createElement('td')
                celda.textContent = valor
                fila.appendChild(celda)
            })

            const acciones = document.createElement('td')

            const editar = document.createElement('button')
            editar.textContent = 'Editar'
            editar.onclick = () => editarProducto(producto)

            const eliminar = document.createElement('button')
            eliminar.textContent = 'Eliminar'
            eliminar.className = 'btn-eliminar'
            eliminar.onclick = () => eliminarProducto(producto._id)

            acciones.append(editar, eliminar)
            fila.appendChild(acciones)
            tabla.appendChild(fila)
        })

    } catch (error) {
        tabla.innerHTML =
            '<tr><td colspan="6">Error al cargar productos</td></tr>'
    }
}


const guardarProducto = async evento => {
    evento.preventDefault()

    const id = document.getElementById('productoId').value
    const token = localStorage.getItem('token')
    const mensaje = document.getElementById('mensaje')

    const producto = {
        nombre: document.getElementById('nombreProducto').value.trim(),
        descripcion: document.getElementById('descripcion').value.trim(),
        precio: Number(document.getElementById('precio').value),
        categoria: document.getElementById('categoriaProducto').value,
        stock: Number(document.getElementById('stock').value),
        imagen: document.getElementById('imagen').value.trim()
    }

    const ruta = id ? '/productos/' + id : '/productos'
    const metodo = id ? 'PUT' : 'POST'

    try {
        const respuesta = await fetch(API + ruta, {
            method: metodo,
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + token
            },
            body: JSON.stringify(producto)
        })

        const datos = await respuesta.json()

        if (!respuesta.ok) {
            mensaje.textContent = datos.mensaje
            return
        }

        alert(id ? 'Producto actualizado' : 'Producto agregado')

        limpiarFormulario()
        cargarInventario()

    } catch (error) {
        mensaje.textContent = 'Error al guardar producto'
    }
}

const editarProducto = producto => {
    document.getElementById('productoId').value = producto._id
    document.getElementById('nombreProducto').value = producto.nombre
    document.getElementById('descripcion').value = producto.descripcion
    document.getElementById('precio').value = producto.precio
    document.getElementById('categoriaProducto').value = producto.categoria
    document.getElementById('stock').value = producto.stock
    document.getElementById('imagen').value = producto.imagen

    document.getElementById('tituloFormulario').textContent =
        'Editar producto'

    window.scrollTo(0, 0)
}

const limpiarFormulario = () => {
    document.getElementById('formProducto').reset()
    document.getElementById('productoId').value = ''
    document.getElementById('mensaje').textContent = ''

    document.getElementById('tituloFormulario').textContent =
        'Agregar producto'
}

const eliminarProducto = async id => {
    if (!confirm('Deseas eliminar este producto?')) {
        return
    }

    try {
        const respuesta = await fetch(API + '/productos/' + id, {
            method: 'DELETE',
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token')
            }
        })

        const datos = await respuesta.json()

        if (!respuesta.ok) {
            alert(datos.mensaje)
            return
        }

        alert('Producto eliminado')
        cargarInventario()

    } catch (error) {
        alert('Error al eliminar producto')
    }
}


const cargarPedidosAdmin = async () => {
    const lista = document.getElementById('pedidosAdmin')

    try {
        const respuesta = await fetch(API + '/pedidos', {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token')
            }
        })

        if (respuesta.status === 401) {
            cerrarSesion()
            return
        }

        if (respuesta.status === 403) {
            window.location.href = 'index.html'
            return
        }

        if (!respuesta.ok) {
            throw new Error()
        }

        const pedidos = await respuesta.json()
        lista.innerHTML = ''

        if (pedidos.length === 0) {
            lista.textContent = 'No hay pedidos registrados'
            return
        }

        pedidos.forEach(pedido => {
            const tarjeta = document.createElement('div')
            tarjeta.className = 'pedido'

            const titulo = document.createElement('h3')
            titulo.textContent = 'Pedido #' + pedido._id.slice(-6)

            const cliente = document.createElement('p')
            cliente.textContent = 'Cliente: ' +
                (pedido.usuario ? pedido.usuario.nombre : 'No disponible')

            const fecha = document.createElement('p')
            fecha.textContent = 'Fecha: ' +
                new Date(pedido.fecha).toLocaleString('es-DO')

            const productos = document.createElement('ul')

            pedido.items.forEach(item => {
                const fila = document.createElement('li')
                fila.textContent = item.nombre + ' x' + item.cantidad
                productos.appendChild(fila)
            })

            const total = document.createElement('p')
            total.textContent = 'Total: RD$ ' + pedido.total.toLocaleString()

            const selector = document.createElement('select')

            const estados = ['pendiente', 'enviado', 'entregado']

            estados.forEach(estado => {
                const opcion = document.createElement('option')
                opcion.value = estado
                opcion.textContent = estado
                selector.appendChild(opcion)
            })

            selector.value = pedido.estado

            const boton = document.createElement('button')
            boton.textContent = 'Actualizar estado'
            boton.onclick = () => cambiarEstadoPedido(
                pedido._id, selector.value
            )

            tarjeta.append(
                titulo, cliente, fecha, productos,
                total, selector, boton
            )

            lista.appendChild(tarjeta)
        })

    } catch (error) {
        lista.textContent = 'Error al cargar pedidos'
    }
}

const cambiarEstadoPedido = async (id, estado) => {
    try {
        const respuesta = await fetch(
            API + '/pedidos/' + id + '/estado', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                },
                body: JSON.stringify({ estado })
            }
        )

        const datos = await respuesta.json()

        if (!respuesta.ok) {
            alert(datos.mensaje)
            return
        }

        alert('Estado actualizado')
        cargarPedidosAdmin()

    } catch (error) {
        alert('Error al actualizar estado')
    }
}


document.addEventListener('DOMContentLoaded', () => {
    const panel = document.getElementById('panelAdmin')

    if (!panel) {
        return
    }

    const token = localStorage.getItem('token')
    const rol = localStorage.getItem('rol')

    if (!token) {
        window.location.href = 'login.html'
        return
    }

    if (rol !== 'admin') {
        window.location.href = 'index.html'
        return
    }

    panel.hidden = false

    cargarInventario()
    cargarPedidosAdmin()

    document.getElementById('formProducto')
        .addEventListener('submit', guardarProducto)

    document.getElementById('cancelar')
        .addEventListener('click', limpiarFormulario)
})