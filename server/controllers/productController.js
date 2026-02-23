import asyncHandler from 'express-async-handler';
import Product from '../models/productModel.js';

const createProduct = asyncHandler(async(req,res)=>{
    const { name,price,description} = req.body;

    const product = new Product({
        name,
        price,
        description,
        user:req.user._id,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
});

const getProduct = asyncHandler(async(req,res)=>{
    const product = await Product.find({});
    res.json(product);
});


const getProductById =asyncHandler(async(req,res)=>{
    const product = await Product.findById(req.params.id);

    if(product){
        res.json(product);
    }else{
        res.status(404);
        throw new Error("Product Not Found");
    }
});

const updateProduct = asyncHandler(async(req,res)=>{
    const product  = await Product.findById(req.params.id);

    if(product){
        product.name =req.body.name || product.name;
        product.price = req.body.price || product.price;
        product.description = req.body.description || product.description;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    }else{
        res.status(404);
        throw new Error("Product Not Found");
    }
});

const deleteProduct = asyncHandler(async(req,res)=>{
    const product = await Product.findById(req.params.id);

    if(product){
        await product.deleteOne();
        res.json({message:"Product removed"});
    }else{
        res.status(404);
        throw new Error("Product Not Found"); 
       }
});

export {createProduct,getProduct,getProductById,updateProduct,deleteProduct};