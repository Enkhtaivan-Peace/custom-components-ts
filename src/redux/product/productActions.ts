import { createAsyncThunk} from "@reduxjs/toolkit";
import ProductService from "../../service/productService";

export const fetchProducts = createAsyncThunk('products/fetchProducts', 
    async () =>{
        const response = await ProductService.getAllProducts();
        return response.data;
    }
)