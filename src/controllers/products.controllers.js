import { getAllProductsService, getProductByIdService, createProductService, deleteProductService } from "../services/products.services.js";

export async function getAllProducts(req, res) {
    const category = req.query.category;
    try {
        const products = await getAllProductsService(category);
        if (products.length > 0) {
            res.status(200).send({
                message: "Productos obtenidos correctamente",
                data: products
            });
        } else {
            res.status(404).send({
                message: "No se encontraron productos",
                data: []
            });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error al obtener los productos" });
    }
}

export const getProductById = async (req, res) => {
    const id = req.params.id;
    if (id) {
        try {
        const  product = await getProductByIdService(id);
        console.log(product);
    if (product) {
        res.send({
            message: "Producto encontrado",
            data: product
        })
    } else {
        res.status(404).send({ message: "Producto no encontrado" });
    }
    }catch (error) {
        console.log(error);
        res.status(500).send({ message: "Error interno del servidor" });
    }
}else {
    res.status(400).send({ message: "El ID del producto es requerido" });
}
};

export const createProduct = async (req, res) => {
    const product = req.body;
    if (product) {
        try {
            const newProduct = await createProductService(product);
            res.status(201).send({
                message: "Producto creado correctamente",
                data: newProduct
            });
        } catch (error) {
            console.log(error);
            res.status(500).send({ message: "Error al crear el producto" });
        }
    } else {
        res.status(400).send({ message: "Los datos del producto son requeridos" });
    }
};

export const deleteProduct = async (req, res) => {
    const id = req.params.id;
    if (id) {
        try {
            const product = await deleteProductService(id);
            if (product) {
                res.send({ message: "Producto eliminado correctamente" });
            } else {
                res.status(404).send({ message: "Producto no encontrado" });
            }
        } catch (error) {
            console.log(error);
            res.status(500).send({ message: "Error al eliminar el producto" });
        }
    } else {
        res.status(400).send({ message: "El ID del producto es requerido" });
    }
};
