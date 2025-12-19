export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">Simply Clone</h2>
          <p className="mt-3 text-gray-400">
            Premium quality products at affordable prices.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Shop</h3>
          <ul className="space-y-2">
            <li>Mens Wear</li>
            <li>Womens Wear</li>
            <li>Electronics</li>
            <li>Accessories</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Support</h3>
          <ul className="space-y-2">
            <li>About Us</li>
            <li>Return Policy</li>
            <li>Shipping Info</li>
            <li>FAQs</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Join Newsletter</h3>
          <p className="text-gray-400 mb-3">
            Get updates on best deals and new arrivals.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Enter email"
              className="px-4 py-2 rounded-l-md w-full outline-none"
            />
            <button className="bg-green-600 px-4 py-2 rounded-r-md text-white hover:bg-green-700">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-gray-400">
        © {new Date().getFullYear()} Simply Clone. All rights reserved.
      </div>
    </footer>
  );
}
