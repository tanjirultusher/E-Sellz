import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import products from "@/data/toys.json";

export default async function ItemDetailsPage({ params }) {
  const { id } = await params;
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
        <Link href="/items" className="btn btn-primary">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8">
      <Link href="/items" className="btn btn-ghost mb-6">
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div>
          <Image 
            src={product.image} 
            alt={product.title}
            width={600}
            height={600}
            className="rounded-xl w-full object-cover shadow-xl"
          />
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">{product.title}</h1>
            <p className="text-xl text-gray-600">{product.bangla}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-4">
            <div className="rating">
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
            <span className="text-lg">
              {product.ratings} ({product.reviews} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="card bg-base-200 p-6">
            <div className="flex items-center gap-4">
              <span className="text-4xl font-bold text-primary">৳{product.price}</span>
              {product.discount > 0 && (
                <>
                  <span className="text-2xl line-through text-gray-500">
                    ৳{Math.round(product.price / (1 - product.discount / 100))}
                  </span>
                  <div className="badge badge-secondary badge-lg">{product.discount}% OFF</div>
                </>
              )}
            </div>
            <div className="text-sm text-gray-600 mt-2">
              {product.sold} items sold
            </div>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Key Features</h3>
            <ul className="space-y-2">
              {product.info.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button className="btn btn-primary btn-lg flex-1">
              Add to Cart
            </button>
            <button className="btn btn-outline btn-lg">
              ♥
            </button>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-12">
        <div className="tabs tabs-boxed mb-6">
          <a className="tab tab-active">Description</a>
          <a className="tab">Q&A</a>
        </div>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-4">Product Description</h2>
            <div className="prose max-w-none">
              {product.description.split('\n\n').map((paragraph, index) => (
                <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Q&A Section */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {product.qna.map((item, index) => (
            <div key={index} className="collapse collapse-plus bg-base-200">
              <input type="radio" name="qna-accordion" defaultChecked={index === 0} />
              <div className="collapse-title text-lg font-medium">
                {item.question}
              </div>
              <div className="collapse-content">
                <p className="text-gray-600">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.filter(p => p.id !== product.id).slice(0, 3).map((relatedProduct) => (
            <Link 
              key={relatedProduct.id} 
              href={`/items/${relatedProduct.id}`}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition"
            >
              <figure className="px-4 pt-4">
                <Image 
                  src={relatedProduct.image} 
                  alt={relatedProduct.title}
                  width={300}
                  height={200}
                  className="rounded-xl h-48 w-full object-cover"
                />
              </figure>
              <div className="card-body">
                <h3 className="card-title text-base">{relatedProduct.title}</h3>
                <p className="text-xl font-bold text-primary">৳{relatedProduct.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
