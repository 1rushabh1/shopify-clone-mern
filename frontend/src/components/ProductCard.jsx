import { cld } from "../utils/cloudinary";

export default function ProductCard({ product }) {
  const publicId = product.images[0].public_id;

  return (
    <div className="bg-white rounded shadow p-3">
      <img
        src={cld(publicId, "w_600,c_fill,f_auto,q_auto")}
        srcSet={`
          ${cld(publicId, "w_300,c_fill,f_auto,q_auto")} 300w,
          ${cld(publicId, "w_600,c_fill,f_auto,q_auto")} 600w,
          ${cld(publicId, "w_1000,c_fill,f_auto,q_auto")} 1000w
        `}
        sizes="(max-width: 600px) 300px, (max-width: 1200px) 600px, 1000px"
        alt={product.title}
        className="w-full h-60 object-cover rounded"
      />

      <h3 className="mt-2 font-semibold">{product.title}</h3>
      <p>₹{product.price}</p>
    </div>
  );
}

