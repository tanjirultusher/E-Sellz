import React from 'react';
import { MdLocationOn, MdPhone, MdEmail, MdAccessTime } from "react-icons/md";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

const ContactPage = () => {
  return (
    <div className="py-8">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Have questions about our products? Need help with your order? We&apos;re here to help! Get in touch with us.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Send us a Message</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">
                    <span className="label-text">First Name *</span>
                  </label>
                  <input 
                    type="text" 
                    placeholder="Your first name" 
                    className="input input-bordered w-full" 
                    required
                  />
                </div>
                <div>
                  <label className="label">
                    <span className="label-text">Last Name *</span>
                  </label>
                  <input 
                    type="text" 
                    placeholder="Your last name" 
                    className="input input-bordered w-full" 
                    required
                  />
                </div>
              </div>

              <div>
                <label className="label">
                  <span className="label-text">Email Address *</span>
                </label>
                <input 
                  type="email" 
                  placeholder="your.email@example.com" 
                  className="input input-bordered w-full" 
                  required
                />
              </div>

              <div>
                <label className="label">
                  <span className="label-text">Phone Number</span>
                </label>
                <input 
                  type="tel" 
                  placeholder="+880 1XXXXXXXXX" 
                  className="input input-bordered w-full" 
                />
              </div>

              <div>
                <label className="label">
                  <span className="label-text">Subject *</span>
                </label>
                <select className="select select-bordered w-full" required>
                  <option disabled selected>Choose a subject</option>
                  <option>Product Inquiry</option>
                  <option>Order Support</option>
                  <option>Shipping Question</option>
                  <option>Return/Exchange</option>
                  <option>General Question</option>
                  <option>Feedback</option>
                </select>
              </div>

              <div>
                <label className="label">
                  <span className="label-text">Message *</span>
                </label>
                <textarea 
                  className="textarea textarea-bordered w-full h-32" 
                  placeholder="Tell us how we can help you..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-block">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Contact Information */}
        <div className="space-y-6">
          {/* Contact Details */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-6">Get in Touch</h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <MdLocationOn className="text-primary text-2xl mt-1" />
                  <div>
                    <h3 className="font-semibold">Address</h3>
                    <p className="text-gray-600">
                      House #123, Road #15<br />
                      Dhanmondi, Dhaka 1205<br />
                      Bangladesh
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MdPhone className="text-primary text-2xl mt-1" />
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <p className="text-gray-600">
                      +880 1800-000000<br />
                      +880 2-9876543
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MdEmail className="text-primary text-2xl mt-1" />
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-gray-600">
                      info@esellz.com<br />
                      support@esellz.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MdAccessTime className="text-primary text-2xl mt-1" />
                  <div>
                    <h3 className="font-semibold">Business Hours</h3>
                    <p className="text-gray-600">
                      Saturday - Thursday: 9:00 AM - 6:00 PM<br />
                      Friday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-xl mb-4">Follow Us</h2>
              <p className="text-gray-600 mb-4">
                Stay connected with us on social media for updates, tips, and special offers.
              </p>
              <div className="flex gap-3">
                <a className="btn btn-circle btn-outline hover:btn-primary">
                  <FaFacebookF />
                </a>
                <a className="btn btn-circle btn-outline hover:btn-primary">
                  <FaInstagram />
                </a>
                <a className="btn btn-circle btn-outline hover:btn-primary">
                  <FaXTwitter />
                </a>
                <a className="btn btn-circle btn-outline hover:btn-primary">
                  <FaLinkedinIn />
                </a>
              </div>
            </div>
          </div>

          {/* FAQ Quick Links */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-xl mb-4">Quick Help</h2>
              <div className="space-y-2">
                <button className="btn btn-ghost btn-sm justify-start w-full">
                  📦 Track Your Order
                </button>
                <button className="btn btn-ghost btn-sm justify-start w-full">
                  🔄 Return & Exchange Policy
                </button>
                <button className="btn btn-ghost btn-sm justify-start w-full">
                  🚚 Shipping Information
                </button>
                <button className="btn btn-ghost btn-sm justify-start w-full">
                  💳 Payment Methods
                </button>
                <button className="btn btn-ghost btn-sm justify-start w-full">
                  ❓ Frequently Asked Questions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="mt-12">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-4">Find Us</h2>
            <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MdLocationOn className="text-4xl mx-auto mb-2" />
                <p>Interactive Map Coming Soon</p>
                <p className="text-sm">Dhanmondi, Dhaka 1205, Bangladesh</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="mt-8">
        <div className="alert alert-info">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <div>
            <h3 className="font-bold">Need Immediate Help?</h3>
            <div className="text-xs">For urgent inquiries, call us directly at +880 1800-000000 or WhatsApp us for quick response.</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;