import { obtenerProductos, obtenerPorId, buscarPorConsulta, crearProducto, eliminarProducto } from "../models/products.models.js";

export const getAllProductsService = async (category) => {
    const products = await obtenerProductos();
    if (category) {
        const products_q = await products.filter(product => product.category === category);
        return products_q;
    } else {

    return products;
    }
};

export const getProductByIdService = async (id) => {
    const product = await obtenerPorId(id);
    return product;
};

export const getProductsByCategoryService = async (category) => {
    if(category) {
        const products_q = await buscarPorConsulta(category);
        return products_q;
    } else {
        const products = await obtenerProductos();
        console.log(products);
        return products;
    }
    };

export const createProductService = async (product) => {
    const new_product = await crearProducto(product);
    return new_product;
}

export const deleteProductService = async (id) => {
    const id_eliminado = await eliminarProducto(id);
    return id_eliminado;
}
