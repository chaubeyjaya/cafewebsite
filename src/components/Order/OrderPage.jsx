"use client";

import Image from "next/image";
import Script from "next/script";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

const products = [
    {
        id: 1,
        name: "Iced Caramel Latte",
        price: 199,
        image: "/image/iced-latte1.jpg",
        desc: "Smooth espresso with caramel and chilled milk.",
    },
    {
        id: 2,
        name: "Cappuccino",
        price: 169,
        image: "/image/cappuccino.jpg",
        desc: "Classic cappuccino with rich foam and bold flavor.",
    },
    {
        id: 3,
        name: "Mocha",
        price: 189,
        image: "/image/mocha.jpg",
        desc: "Espresso with chocolate and steamed milk.",
    },
    {
        id: 4,
        name: "Espresso",
        price: 139,
        image: "/image/espresso.jpg",
        desc: "Strong, bold and pure espresso shot.",
    },
    {
        id: 5,
        name: "Flat White",
        price: 179,
        image: "/image/flat-white.jpg",
        desc: "Smooth ristretto shots with velvety steamed milk.",
    },
    {
        id: 6,
        name: "Americano",
        price: 149,
        image: "/image/americano.jpg",
        desc: "Rich espresso shots topped with hot water.",
    },
    {
        id: 7,
        name: "Irish Coffee",
        price: 249,
        image: "/image/irish-coffee.jpg",
        desc: "Classic hot coffee paired with rich, creamy notes.",
    },
    {
        id: 8,
        name: "Hazelnut Frappé",
        price: 219,
        image: "/image/hazelnut-frappe.jpg",
        desc: "Blended iced coffee with premium hazelnut syrup.",
    },
];

export default function OrderPage() {
    const searchParams = useSearchParams();
    const id = Number(searchParams.get("id"));

    const product = products.find((item) => item.id === id);

    const [quantity, setQuantity] = useState(1);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    });

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#120d09] text-white text-3xl">
                Product Not Found
            </div>
        );
    }

    const saveOrder = async (payment) => {
        const orderData = {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            address: formData.address,
            productName: product.name,
            quantity: quantity,
            amount: product.price * quantity,
            paymentId: payment.razorpay_payment_id,
            orderId: payment.razorpay_order_id,
            status: "Paid"
        };

        try {
            const response = await fetch("http://localhost:5000/api/order/save", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(orderData)
            });

            const data = await response.json();
            console.log("Order saved successfully:", data);
            alert("Order Placed & Saved Successfully!");
        } catch (error) {
            console.error("Error saving order to DB:", error);
            alert("Payment was successful, but saving the order failed.");
        }
    };

    const handlePayment = async () => {
        // Form Validation Check
        if (!formData.name || !formData.email || !formData.phone || !formData.address) {
            alert("Please fill out all the input fields before paying.");
            return;
        }

        try {
            // 1. Create order on your Express backend
            const response = await fetch("http://localhost:5000/api/payment/create-order", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    amount: product.price * quantity
                })
            });

            const order = await response.json();

            if (!order || !order.id) {
                alert("Failed to initiate order checkout. Check backend terminal logs.");
                return;
            }

            // 2. Setup Razorpay Checkout Options
            const options = {
                key: "rzp_test_TAfTv8dJNnuyuu", 
                amount: order.amount, 
                currency: "INR",
                name: "Coffee Shop",
                description: product.name,
                order_id: order.id,
                handler: function (response) {
                    saveOrder(response);
                },
                prefill: {
                    name: formData.name,
                    email: formData.email,
                    contact: formData.phone
                },
                theme: {
                    color: "#c68b59"
                }
            };

            // 3. Trigger Test Mode Modal window popup
            const razorpay = new window.Razorpay(options);
            razorpay.open();

        } catch (error) {
            console.error("Payment Error:", error);
            alert("Could not connect to payment gateway.");
        }
    };

    return (
        <>
            <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

            <section className="min-h-screen bg-[#120d09] py-16 px-6">
                <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
                    
                    {/* Product Summary Column */}
                    <div className="bg-[#2b1b14] rounded-3xl p-8 shadow-xl">
                        <div className="relative h-[420px] w-full overflow-hidden rounded-2xl">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>

                        <h2 className="text-white text-4xl font-bold mt-6">
                            {product.name}
                        </h2>

                        <p className="text-gray-400 mt-4">
                            {product.desc}
                        </p>

                        <h3 className="text-[#d8a76c] text-3xl font-bold mt-6">
                            ₹{product.price}
                        </h3>
                    </div>

                    {/* Form & Order Details Column */}
                    <div className="bg-[#2b1b14] rounded-3xl p-8 shadow-xl">
                        <h1 className="text-white text-4xl font-bold mb-8">
                            Place Your Order
                        </h1>

                        <div className="mb-8">
                            <label className="text-white text-lg block mb-3">
                                Quantity
                            </label>

                            <div className="flex items-center gap-5">
                                <button
                                    type="button"
                                    onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                                    className="w-12 h-12 rounded-full bg-[#3a261b] text-white text-2xl transition hover:bg-[#4a3224]"
                                >
                                    -
                                </button>

                                <span className="text-white text-3xl font-semibold">
                                    {quantity}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-12 h-12 rounded-full bg-[#3a261b] text-white text-2xl transition hover:bg-[#4a3224]"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <input
                                type="text"
                                placeholder="Full Name"
                                className="w-full p-4 rounded-xl bg-[#3a261b] text-white outline-none focus:ring-2 focus:ring-[#c68b59]"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />

                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full p-4 rounded-xl bg-[#3a261b] text-white outline-none focus:ring-2 focus:ring-[#c68b59]"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />

                            <input
                                type="tel"
                                placeholder="Phone Number"
                                className="w-full p-4 rounded-xl bg-[#3a261b] text-white outline-none focus:ring-2 focus:ring-[#c68b59]"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />

                            <textarea
                                rows={4}
                                placeholder="Delivery Address"
                                className="w-full p-4 rounded-xl bg-[#3a261b] text-white outline-none resize-none focus:ring-2 focus:ring-[#c68b59]"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            />
                        </div>

                        <div className="flex justify-between items-center mt-8 border-t border-gray-700 pt-6">
                            <span className="text-white text-2xl">Total</span>
                            <span className="text-[#d8a76c] text-3xl font-bold">
                                ₹{product.price * quantity}
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={handlePayment}
                            className="w-full mt-8 bg-[#c68b59] hover:bg-[#b87b49] text-white py-4 rounded-xl text-xl font-semibold transition shadow-md"
                        >
                            Pay Now
                        </button>
                    </div>

                </div>
            </section>
        </>
    );
}