# Carrito de Compra - Proyecto DWEC

## Descripción

Aplicación web de un carrito de compra con funcionalidades avanzadas de JavaScript. El proyecto permite añadir productos mediante un formulario, gestionar cantidades, eliminar productos y guardar el carrito en el navegador.

## Funcionalidades Nuevas

### 1. Formulario con Validaciones

He añadido un formulario para añadir productos con tres campos:
- **Nombre del producto**: Obligatorio, mínimo 3 caracteres y máximo 50
- **Precio**: Debe ser un número mayor que 0
- **Cantidad**: Debe ser un número entero positivo (mínimo 1)

Las validaciones se ejecutan en tiempo real mientras escribes. Si hay errores, aparecen mensajes debajo de cada campo explicando qué está mal. Los campos se ponen rojos si hay error y verdes si están correctos.

### 2. Guardado Automático (LocalStorage)

El carrito se guarda automáticamente en el navegador cada vez que:
- Añades un producto
- Cambias la cantidad
- Eliminas un producto
- Vacías el carrito

Cuando vuelves a abrir la página, el carrito se carga automáticamente con los productos que tenías antes. Así no pierdes tu carrito aunque cierres el navegador.

### 3. Gestión de Productos

Cada producto en el carrito tiene:
- Botones **+** y **-** para cambiar la cantidad
- Botón **X** para eliminar el producto
- Si reduces la cantidad a 0, el producto se elimina automáticamente

También hay dos botones principales:
- **Vaciar Carrito**: Elimina todos los productos (pide confirmación)
- **Finalizar Compra**: Muestra un resumen y vacía el carrito (pide confirmación)

### 4. Mensajes Dinámicos

La aplicación muestra mensajes informativos cuando:
- Añades un producto correctamente
- Hay errores en el formulario
- Eliminas un producto
- Vacías el carrito
- Finalizas una compra
- Se recupera el carrito al cargar la página

Los mensajes aparecen durante 3 segundos y luego desaparecen automáticamente.

### 5. Resumen del Carrito

El carrito muestra siempre:
- Número total de productos
- Precio total de la compra

Estos valores se actualizan automáticamente cada vez que cambias algo.

## Cómo Usar

1. Abre el archivo `index.html` en tu navegador
2. Rellena el formulario con los datos del producto
3. Haz clic en "Añadir al Carrito"
4. Gestiona las cantidades con los botones + y -
5. Elimina productos con el botón X
6. Vacía todo el carrito o finaliza la compra con los botones de abajo