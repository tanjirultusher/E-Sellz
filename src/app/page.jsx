import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="hero bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg py-20">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold mb-6">Welcome to E-Sellz</h1>
            <p className="text-xl mb-8">
              Discover amazing educational toys and products for your kids. Quality, fun, and learning combined!
            </p>
            <Link href="/items" className="btn btn-primary btn-lg">
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12">
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body items-center text-center">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="card-title">Quality Products</h3>
              <p>All our toys are made from safe, non-toxic materials perfect for kids</p>
            </div>
          </div>
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body items-center text-center">
              <div className="text-5xl mb-4">🚚</div>
              <h3 className="card-title">Fast Delivery</h3>
              <p>Quick and reliable shipping across all districts in Bangladesh</p>
            </div>
          </div>
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body items-center text-center">
              <div className="text-5xl mb-4">💯</div>
              <h3 className="card-title">Best Prices</h3>
              <p>Competitive pricing with regular discounts and offers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 bg-base-200 rounded-lg">
        <h2 className="text-4xl font-bold text-center mb-12">Popular Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-8">
          <div className="text-center p-6 bg-base-100 rounded-lg hover:shadow-lg transition">
            <div className="text-4xl mb-3">🧮</div>
            <h3 className="font-semibold">Learning Toys</h3>
          </div>
          <div className="text-center p-6 bg-base-100 rounded-lg hover:shadow-lg transition">
            <div className="text-4xl mb-3">🦸</div>
            <h3 className="font-semibold">Costumes</h3>
          </div>
          <div className="text-center p-6 bg-base-100 rounded-lg hover:shadow-lg transition">
            <div className="text-4xl mb-3">🎨</div>
            <h3 className="font-semibold">Creative Sets</h3>
          </div>
          <div className="text-center p-6 bg-base-100 rounded-lg hover:shadow-lg transition">
            <div className="text-4xl mb-3">🔧</div>
            <h3 className="font-semibold">Building Kits</h3>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12">
        <div className="stats stats-vertical lg:stats-horizontal shadow w-full">
          <div className="stat">
            <div className="stat-title">Total Products</div>
            <div className="stat-value text-primary">500+</div>
            <div className="stat-desc">Educational toys available</div>
          </div>
          <div className="stat">
            <div className="stat-title">Happy Customers</div>
            <div className="stat-value text-secondary">2,000+</div>
            <div className="stat-desc">Satisfied families</div>
          </div>
          <div className="stat">
            <div className="stat-title">Districts Covered</div>
            <div className="stat-value">64</div>
            <div className="stat-desc">All over Bangladesh</div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 bg-base-200 rounded-lg">
        <h2 className="text-4xl font-bold text-center mb-12">What Parents Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8">
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <p className="text-lg mb-4">"Amazing quality toys! My kids love the learning board. Highly recommended!"</p>
              <div className="flex items-center gap-3">
                <div className="avatar placeholder">
                  <div className="bg-neutral text-neutral-content w-12 rounded-full">
                    <span>SA</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold">Sarah Ahmed</h4>
                  <div className="rating rating-sm">
                    <input type="radio" className="mask mask-star-2 bg-orange-400" checked readOnly />
                    <input type="radio" className="mask mask-star-2 bg-orange-400" checked readOnly />
                    <input type="radio" className="mask mask-star-2 bg-orange-400" checked readOnly />
                    <input type="radio" className="mask mask-star-2 bg-orange-400" checked readOnly />
                    <input type="radio" className="mask mask-star-2 bg-orange-400" checked readOnly />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <p className="text-lg mb-4">"Fast delivery and excellent customer service. Will definitely order again!"</p>
              <div className="flex items-center gap-3">
                <div className="avatar placeholder">
                  <div className="bg-neutral text-neutral-content w-12 rounded-full">
                    <span>RK</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold">Rahim Khan</h4>
                  <div className="rating rating-sm">
                    <input type="radio" className="mask mask-star-2 bg-orange-400" checked readOnly />
                    <input type="radio" className="mask mask-star-2 bg-orange-400" checked readOnly />
                    <input type="radio" className="mask mask-star-2 bg-orange-400" checked readOnly />
                    <input type="radio" className="mask mask-star-2 bg-orange-400" checked readOnly />
                    <input type="radio" className="mask mask-star-2 bg-orange-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-12">
        <div className="card bg-gradient-to-r from-purple-500 to-pink-500 text-white">
          <div className="card-body items-center text-center">
            <h2 className="card-title text-3xl mb-4">Stay Updated!</h2>
            <p className="mb-6">Subscribe to our newsletter for exclusive deals and new arrivals</p>
            <div className="join">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="input input-bordered join-item text-black" 
              />
              <button className="btn btn-primary join-item">Subscribe</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Start Shopping?</h2>
        <p className="text-xl mb-8 text-gray-600">Browse our collection of educational toys and find the perfect gift for your child</p>
        <Link href="/items" className="btn btn-primary btn-lg">
          View All Products
        </Link>
      </section>
    </div>
  );
}
