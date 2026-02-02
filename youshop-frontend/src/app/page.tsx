import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto py-12 px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to YouShop
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Your modern e-commerce platform
          </p>
          
          <div className="space-x-4">
            <Link
              href="/products"
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 inline-block"
            >
              Browse Products
            </Link>
            <Link
              href="/register"
              className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 inline-block"
            >
              Get Started
            </Link>
          </div>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Wide Selection</h3>
            <p className="text-gray-600">Browse thousands of products across multiple categories</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Secure Shopping</h3>
            <p className="text-gray-600">Shop with confidence using our secure payment system</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Get your orders delivered quickly and safely</p>
          </div>
        </div>
      </main>
    </div>
  );
}