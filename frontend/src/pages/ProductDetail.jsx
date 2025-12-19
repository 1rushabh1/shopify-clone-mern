import { cld } from "../utils/cloudinary";

export default function ProductDetail({ product }) {
  const publicId = product.images[0].public_id;

  return (
    <div className="max-w-4xl mx-auto p-5">
      <img
        src={cld(publicId, "w_1000,c_limit,f_auto,q_auto")}
        srcSet={`
          ${cld(publicId, "w_600,c_limit,f_auto,q_auto")} 600w,
          ${cld(publicId, "w_1000,c_limit,f_auto,q_auto")} 1000w,
          ${cld(publicId, "w_1500,c_limit,f_auto,q_auto")} 1500w
        `}
        sizes="(max-width: 768px) 600px, 1000px"
        alt={product.title}
        className="w-full rounded"
      />

      {/* other product info */}
    </div>
  );
}

