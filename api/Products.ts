import axios from 'axios';

export async function ProductsAPI() {
    return axios.get(`${process.env.BASE_URL}${process.env.PRODUCTS_URL}`);
}

export async function ProductsByIDAPI(id: string) {
    return axios.get(`${process.env.BASE_URL}${process.env.PRODUCTS_URL}/${id}`);
}

export async function ProductsByCategoryAPI(category: string) {
    return axios.get(`${process.env.BASE_URL}${process.env.PRODUCTS_URL}?product_category=${category}`);
}
