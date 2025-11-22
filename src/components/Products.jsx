import React, { useState } from "react";

const Products = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        proctname: "",
        productcategory: "",
        productprice: "",
        productimage: "",

    });

    const [users, setUsers] = useState([]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setUsers([...users, formData]);

        // Reset form
        setFormData({
            proctname: "",
            productcategory: "",
            productprice: "",
            productimage: "",
        });

        setIsOpen(false);

    };

    return (
        <div style={{ padding: "20px" }}>
            {/* Top Section */}
            <div
                style={{
                    width: "100%",
                    height: "100px",
                    boxShadow: "0px 4px 6px 8px rgb(0,0,0,0.2)",
                    borderRadius: "8px",
                    padding: "5px",
                    margin: " 0 2px"
                }}
            >
                <h1 style={{
                    position: "absolute",
                    margin: "2% auto",
                    color: "red"
                }}>Add Products</h1>
                <input
                    type="search"
                    placeholder="Search Products"
                    style={{
                        width: "300px", height: "40px", padding: "10px",
                        margin: "3% auto",
                        marginLeft: "440px"
                    }}
                />
                <button
                    style={{
                        float: "right",
                        width: "150px",
                        height: "40px",
                        backgroundColor: "lightblue",
                        border: "1px solid black",
                        borderRadius: "6px",
                        cursor: "pointer",
                        margin: "3% auto",
                        marginRight: "50px",

                    }}
                    onClick={() => setIsOpen(true)}
                >
                    Add Products
                </button>
            </div>

            {/* Table Section */}
            {users.length > 0 && (
                <table
                    border="1"
                    cellPadding="10"
                    style={{

                        width: "100%",
                        borderCollapse: "collapse",
                        marginTop: "50px",
                        textAlign: "center",

                    }}
                >
                    <thead style={{ backgroundColor: "#44baecff" }}>
                        <tr>
                            <th style={{padding:"10px"}}>Products Name</th>
                            <th style={{padding:"10px"}}>Products Category</th>
                            <th style={{padding:"10px"}}>Products Price</th>
                            <th style={{padding:"10px"}}>Products Image</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((Products, index) => (
                            <tr key={index} >
                                <td style={{
                                    padding: "10px",
                                    fontWeight: "bold"
                                }}>{Products.productname}</td>
                                <td style={{
                                    padding: "10px",
                                    fontWeight: "bold"
                                }}>{Products.productcategory}</td>
                                <td style={{
                                    padding: "10px",
                                    fontWeight: "bold"
                                }}>{Products.productprice}</td>
                                <td style={{
                                    padding: "10px",
                                    fontWeight: "bold"
                                }}>
                                    {Products.productcimage}</td>
                                <td style={{
                                    padding: "10px",
                                    fontWeight: "bold"
                                }}>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {/* Modal */}
            {isOpen && (
                <div
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100vw",
                        height: "100vh",
                        backgroundColor: "rgba(0,0,0,0.5)",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    <div
                        style={{
                            width: "400px",
                            height: "500px",
                            lineHeight: "40px",
                            backgroundColor: "white",
                            borderRadius: "10px",
                            padding: "30px",
                            boxShadow: "0px 4px 10px rgba(0,0,0,0.3)",
                            position: "relative",
                        }}
                    >
                        {/* Cancel Icon */}
                        <span
                            onClick={() => setIsOpen(false)}
                            style={{
                                position: "absolute",
                                top: "10px",
                                right: "15px",
                                fontSize: "20px",
                                fontWeight: "bold",
                                color: "#333",
                                cursor: "pointer",
                            }}
                        >
                            ✖
                        </span>

                        <h2 style={{ textAlign: "center" }}>Add User</h2>
                        <form
                            onSubmit={handleSubmit}
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "10px",
                                marginTop: "15px",
                            }}
                        >
                            <input
                                type="text"
                                name="productname"
                                placeholder="Product Name"
                                value={formData.productname}
                                onChange={handleChange}
                                required
                                style={{
                                    height: "30px",
                                    padding: "4px",
                                }}
                            />
                            <input
                                type="text"
                                name="productcategory"
                                placeholder="Product Category"
                                value={formData.productcategory}
                                onChange={handleChange}
                                required
                                style={{
                                    height: "30px",
                                    padding: "4px",
                                }}
                            />
                            <input
                                type="text"
                                name="productprice"
                                placeholder="Product Price"
                                value={formData.productprice}
                                onChange={handleChange}
                                required
                                style={{
                                    height: "30px",
                                    padding: "4px",
                                }}
                            />
                            <input
                                type="file"
                                name="productimage"
                                placeholder="Product Image"
                                value={formData.productimage}
                                onChange={handleChange}
                                required
                                style={{
                                    height: "30px",
                                    padding: "4px",
                                }}
                            />


                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    marginTop: "10px",
                                }}
                            >
                                <button
                                    type="submit"
                                    style={{
                                        padding: "10px 20px",
                                        borderRadius: "6px",
                                        border: "none",
                                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                        color: "white",
                                        width: "100%",
                                    }}
                                >
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Products;
