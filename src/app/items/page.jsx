import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import products from "@/data/toys.json";

const ItemsPage = () => {
  return (
    <div className="py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Our Products</h1>
        <p className="text-lg text-gray-600">Explore our collection of educational toys and learning materials</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition">
            <figure className="px-4 pt-4">
              <Image 
                src={product.image} 
                alt={product.title}
                width={400}
                height={300}
                className="rounded-xl h-64 w-full object-cover"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title text-lg">
                {product.title}
                
              </h2>
              <p className="text-sm text-gray-600 line-clamp-2">{product.bangla}</p>
              
              <div className="flex items-center gap-2 my-2">
                <div className="rating rating-sm">
                  {[...Array(5)].map((_, i) => (
                    <input 
                      key={i}
                      type="radio" 
                      className="mask mask-star-2 bg-orange-400" 
                      checked={i < Math.floor(product.ratings)}
                      readOnly
                    />
                  ))}
                </div>
                <span className="text-sm">({product.reviews} reviews)</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-primary">৳{product.price}</span>
                {product.discount > 0 && (
                  <span className="text-sm line-through text-gray-500">
                    ৳{Math.round(product.price / (1 - product.discount / 100))}
                  </span>
                )}
              </div>

              <div className="text-sm text-gray-500">
                Sold: {product.sold} items
              </div>

              <div className="card-actions justify-end mt-4">
                <Link href={`/items/${product.id}`} className="btn btn-primary btn-block">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItemsPage;