import { createContext, useState, useEffect } from 'react';
import clienteAxios from '../config/axios';

// Crear contexto
const ProductoContext = createContext();

const ProductoProvider = ({ children }) => {

    // =========================
    // ESTADOS
    // =========================

    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(false);

    const [alerta, setAlerta] = useState({
        msg: '',
        error: false
    });

    const [modoEdicion, setModoEdicion] = useState(false);

    const [editandoId, setEditandoId] = useState(null);

    // Estado del formulario
    const [form, setForm] = useState({
        nombre: '',
        precio: '',
        imagen: ''
    });

    // =========================
    // MANEJAR INPUTS
    // =========================

    const handleInputChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    // =========================
    // RESETEAR FORMULARIO
    // =========================

    const resetForm = () => {

        setForm({
            nombre: '',
            precio: '',
            imagen: ''
        });

        setModoEdicion(false);
        setEditandoId(null);

    };

    // =========================
    // ALERTAS
    // =========================

    const mostrarAlerta = (msg, error = false) => {

        setAlerta({
            msg,
            error
        });

        setTimeout(() => {

            setAlerta({
                msg: '',
                error: false
            });

        }, 3000);

    };

    // =========================
    // GET - LISTAR PRODUCTOS
    // =========================

    const fetchProductos = async () => {

        setCargando(true);

        try {

            const { data } = await clienteAxios.get('/api/productos');

            setProductos(data);

        } catch (error) {

            mostrarAlerta('Error al cargar los productos', true);

        } finally {

            setCargando(false);

        }

    };

    // =========================
    // POST - CREAR PRODUCTO
    // =========================

    const crearProducto = async (e) => {

        e.preventDefault();

        setCargando(true);

        try {

            const { data } = await clienteAxios.post('/api/productos', form);

            setProductos([...productos, data]);

            mostrarAlerta('Producto creado correctamente');

            resetForm();

        } catch (error) {

            const msg =
                error.response?.data?.message || 'Error al crear';

            mostrarAlerta(msg, true);

        } finally {

            setCargando(false);

        }

    };

    // =========================
    // CARGAR DATOS PARA EDITAR
    // =========================

    const editarProducto = (producto) => {

        setForm({
            nombre: producto.nombre,
            precio: producto.precio,
            imagen: producto.imagen
        });

        setModoEdicion(true);

        setEditandoId(producto.id);

    };

    // =========================
    // PUT - ACTUALIZAR PRODUCTO
    // =========================

    const actualizarProducto = async (e) => {

        e.preventDefault();

        setCargando(true);

        try {

            const { data } = await clienteAxios.put(
                `/api/productos/${editandoId}`,
                form
            );

            setProductos(
                productos.map((p) =>
                    p.id === editandoId ? data : p
                )
            );

            mostrarAlerta('Producto actualizado correctamente');

            resetForm();

        } catch (error) {

            mostrarAlerta('Error al actualizar', true);

        } finally {

            setCargando(false);

        }

    };

    // =========================
    // DELETE - ELIMINAR PRODUCTO
    // =========================

    const eliminarProducto = async (id) => {

        if (!confirm('¿Confirma eliminar este producto?')) {
            return;
        }

        setCargando(true);

        try {

            await clienteAxios.delete(`/api/productos/${id}`);

            setProductos(
                productos.filter((p) => p.id !== id)
            );

            mostrarAlerta('Producto eliminado');

        } catch (error) {

            mostrarAlerta('Error al eliminar', true);

        } finally {

            setCargando(false);

        }

    };

    // =========================
    // CARGAR PRODUCTOS AL INICIAR
    // =========================

    useEffect(() => {

        fetchProductos();

    }, []);

    // =========================
    // PROVIDER
    // =========================

    return (

        <ProductoContext.Provider
            value={{
                productos,
                form,
                alerta,
                cargando,
                modoEdicion,
                handleInputChange,
                crearProducto,
                actualizarProducto,
                editarProducto,
                eliminarProducto,
                resetForm,
            }}
        >

            {children}

        </ProductoContext.Provider>

    );

};

export { ProductoProvider };

export default ProductoContext;