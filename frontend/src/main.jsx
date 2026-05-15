import React from 'react';
import ReactDOM from 'react-dom/client';

import { ProductoProvider } from './context/ProductoProvider';
import Producto from './views/Producto';

import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(

    <React.StrictMode>

        {/* 
            ProductoProvider envuelve a Producto
            y le da acceso al estado global
        */}

        <ProductoProvider>

            <Producto />

        </ProductoProvider>

    </React.StrictMode>

);

/*

Si tienes más módulos, puedes anidar Providers:

<LoadingProvider>

    <ProductoProvider>

        <CarritoProvider>

            <Producto />

        </CarritoProvider>

    </ProductoProvider>

</LoadingProvider>

*/