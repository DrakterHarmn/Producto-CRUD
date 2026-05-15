import { useContext } from 'react'
import ProductoContext from '../context/ProductoProvider'
const useProducto = () => useContext(ProductoContext)
export default useProducto
// ¿Cómo se usa en cualquier componente?
// const { productos, crearProducto, eliminarProducto } = useProducto()
// Una línea da acceso a TODO el Provider