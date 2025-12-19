import React, { useState } from "react";
import API from "../../services/api";
import ImageUploader from "../../components/ImageUploader";

export default function CreateProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);   // array of Cloudinary images

  const handleImageUploaded = (data) => {
    // data.url & data.public_id come from Cloudinary
    setImages([...images, data]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newProduct = {
      title,
      price,
      description,
      images,   // now contains Cloudinary URLs!
    };

    try {
      await API.post("/products", newProduct);
      alert("Product created successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to create product");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-5">
      <h1 className="text-xl font-bold mb-4">Create Product</h1>

      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input
          className="border p-2 w-full mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Description</label>
        <textarea
          className="border p-2 w-full mb-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>Price</label>
        <input
          className="border p-2 w-full mb-3"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        {/* Image Upload Section */}
        <label>Upload Product Images</label>
        <ImageUploader onUploaded={handleImageUploaded} />

        {/* Show uploaded preview */}
        {images.length > 0 && (
          <div className="mt-3">
            <h3 className="font-semibold">Uploaded Images:</h3>
            <div className="grid grid-cols-3 gap-3 mt-2">
              {images.map((img) => (
                <img
                  key={img.public_id}
                  src={img.url}
                  alt="product"
                  className="w-full rounded"
                />
              ))}
            </div>
          </div>
        )}

        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save Product
        </button>
      </form>
    </div>
  );
}
