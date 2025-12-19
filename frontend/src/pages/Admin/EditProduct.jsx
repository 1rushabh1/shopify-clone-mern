import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../services/api";
import ImageUploader from "../../components/ImageUploader";

export default function EditProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    API.get(`/products/${id}`).then(res => setProduct(res.data));
  }, [id]);

  const handleImageUploaded = (data) => {
    setProduct(prev => ({
      ...prev,
      images: [...(prev.images || []), data],
    }));
  };

  const save = async () => {
    await API.put(`/products/${id}`, product);
    alert("Product updated");
  };

  if (!product) return "Loading...";

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-xl font-bold mb-3">Edit Product</h1>

      {/* Title */}
      <input
        value={product.title}
        onChange={e =>
          setProduct({ ...product, title: e.target.value })
        }
        className="border p-2 w-full mb-3"
        placeholder="Product title"
      />

      {/* Description */}
      <textarea
        value={product.description || ""}
        onChange={e =>
          setProduct({ ...product, description: e.target.value })
        }
        className="border p-2 w-full mb-3"
        rows={4}
        placeholder="Product description"
      />

      {/* Price */}
      <input
        type="number"
        value={product.price}
        onChange={e =>
          setProduct({ ...product, price: Number(e.target.value) })
        }
        className="border p-2 w-full mb-3"
        placeholder="Price"
      />

      {/* Existing Images */}
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Images</h3>
        <div className="grid grid-cols-3 gap-3">
          {product.images?.map((img) => (
            <div key={img.public_id} className="relative">
              <img
                src={img.url}
                alt="product"
                className="w-full h-28 object-cover rounded"
              />
              <button
                onClick={() =>
                  setProduct({
                    ...product,
                    images: product.images.filter(
                      i => i.public_id !== img.public_id
                    ),
                  })
                }
                className="absolute top-1 right-1 bg-red-600 text-white text-xs px-2 py-1 rounded"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Upload New Image */}
      <ImageUploader onUploaded={handleImageUploaded} />

      {/* Save */}
      <button
        onClick={save}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Update Product
      </button>
    </div>
  );
}
