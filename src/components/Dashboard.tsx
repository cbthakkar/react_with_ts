import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../toolkit/counterSlice";
import type { RootState } from "../toolkit/store";

interface User {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    tags: string[];
    brand: string;
    sku: string;
    weight: number;
    dimensions: {
      width: number;
      height: number;
      depth: number;
    };
    warrantyInformation: string;
    shippingInformation: string;
    availabilityStatus: string;
    reviews: {
      rating: number;
      comment: string;
      date: string;
      reviewerName: string;
      reviewerEmail: string;
    }[];
    returnPolicy: string;
    minimumOrderQuantity: number;
    meta: {
      createdAt: string;
      updatedAt: string;
      barcode: string;
      qrCode: string;
    };
    images: string[];
    thumbnail: string;
  }


const Dashboard = () => {
    
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const getCartData = useSelector((state:RootState) => state.counter.productData);
    console.log(getCartData, 'cartdata');
    

    const [user, setUsers] = useState<User[]>([]);


    const getUserData = async () => {
        try {
            const response = await axios.get(`https://dummyjson.com/products?limit=10000`);
            console.log(response.data, '1212');  
            setUsers(response?.data?.products);
        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    }

    useEffect(() => {
        getUserData();
    }, []);

    const logoutFuc = () => {
        localStorage.removeItem("token");
        navigate("/");
    }

    const addHandle = (item: User) => {
        const findData = getCartData.find((data: User) => data.id === item.id);
        if (findData) {
            alert("Product already in cart");
            return;
        }
        dispatch(addProduct(item));
    }
    return (
        <div className="min-h-screen w-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8">
            <button onClick={logoutFuc}>Logout</button>
            <h1>Dashboard</h1>
            <p>Welcome to the dashboard!</p>

            <div className="grid grid-cols-4 gap-4 border p-4 mt-4 bg-white rounded-2xl shadow-lg">
                {
                    user?.slice(0,10)?.map((item) => (
                        <div key={item.id} className="border p-4 rounded-lg shadow-md">
                            <p className="font-bold">Name: <span>{item?.brand}</span></p>
                            <p className="font-bold">Title: <span>{item.title}</span></p>
                            <p className="font-bold">category: <span>{item.category}</span></p>
                            <img className="mt-5" src={item?.thumbnail} alt="test_img" />
                            <button onClick={() => addHandle(item)}>Add to cart</button>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default Dashboard;