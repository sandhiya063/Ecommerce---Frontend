import React,{useEffect,useState} from "react";
import axios from "axios";
import { FaRupeeSign } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import './Home.css'


const Home=()=>{
    const navigate = useNavigate();
    const[products,setProducts]=useState([]);
    const [error, setError] = useState("");
    const [wishlist, setWishlist] = useState(
    JSON.parse(localStorage.getItem("wishlist") || "[]"));

    useEffect(()=>{
        axios.get("http://localhost:5000/addProduct")
        .then((res)=>setProducts(res.data))
        .catch((err)=>{
            console.log(err);
            
            setError("Could not load products. Is the server running")
        })
    },[])
    const handleWishlist = (product) => {

    const exists = wishlist.some(
        (item) => item._id === product._id
    );

    const updatedWishlist = exists
        ? wishlist.filter((item) => item._id !== product._id): [...wishlist, product];

    setWishlist(updatedWishlist);

    localStorage.setItem(
        "wishlist",
        JSON.stringify(updatedWishlist)
    )};

    return (
        <div className="home-page">
            <h1 className="title">Trending Category</h1>

            <div className="category-container">
            {products.map((i)=>(
                
                <div className="category-card" key={i._id}>
                    <button
    className="wishlist-heart"
    onClick={() => handleWishlist(i)}
>
    <FaHeart
        color={
            wishlist.some((item) => item._id === i._id) ? "red" : "white"}/></button>

                <img src={i.image}/>
                <h3>{i.name}</h3>
             
                <span className="discounter-price"><FaRupeeSign />{i.discountedPrice}</span>
                <span className="original-price"><FaRupeeSign />{i.price}</span>
                <span className="discount-label">
              {Math.round(
              ((i.price - i.discountedPrice) /  i.price) * 100)}% OFF </span>
                <p><FaStar style={{ color: "orange" }} /> {i.ratings}</p>
                <p>{i.description}</p>
                <button className="buy-now-btn"
                 onClick={() =>
                 navigate("/product-details", {state: {product:i }})}>Buy Now</button>
                </div>

            ))}
            </div>
        </div>
    )
}

export default Home
