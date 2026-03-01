import { create } from "zustand";



type Product = {
    id: number;
    name: string;
    price: number;
    category: string;
    description: string;
    image: string;
}
type CartStoreType = {
    cart: Product[];
    addToCart: (product:Product) => void;
    removeFromCart: (id: Product["id"]) => void;
    clear: () => void;
}

const initStore = (initialState = []) => 
create<CartStoreType>((set) => ({
    cart: initialState,
    // add product to cart
    addToCart: (product: Product) => set((prevState: Record<string, any>) => ({ cart: [...prevState.cart, product] })),
    // remove product from cart by productId
    removeFromCart: (id: Product["id"]) => set((prevState: Record<string, any>) => ({cart: prevState.cart.filter((product: Product) => product.id !== id)})),
    // clear cart
    clear: () => set({ cart: [] })
}))

export const useCart = initStore()