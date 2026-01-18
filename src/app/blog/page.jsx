import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Top 10 Educational Toys for Early Learning",
      excerpt: "Discover the best educational toys that help children develop cognitive skills while having fun. From counting boards to creative sets.",
      author: "Sarah Ahmed",
      date: "January 15, 2025",
      readTime: "5 min read",
      image: "https://i.ibb.co.com/p6Q0fchX/81a72-DDFc-KL-AC-SL1500.jpg",
      category: "Education"
    },
    {
      id: 2,
      title: "How Role-Playing Costumes Boost Child Development",
      excerpt: "Learn how dress-up play and role-playing costumes contribute to your child's social, emotional, and creative development.",
      author: "Dr. Rahman Khan",
      date: "January 12, 2025",
      readTime: "4 min read",
      image: "https://i.ibb.co.com/1tNhx5Ct/81-Vy-ni-Yxs-L-AC-SX679.jpg",
      category: "Development"
    },
    {
      id: 3,
      title: "STEM Learning Made Fun: Engineering Toys for Kids",
      excerpt: "Explore how engineering toys and building sets can introduce children to STEM concepts in an engaging and playful way.",
      author: "Fatima Ali",
      date: "January 10, 2025",
      readTime: "6 min read",
      image: "https://i.ibb.co.com/W4L8SFbK/image.png",
      category: "STEM"
    },
    {
      id: 4,
      title: "Screen-Free Learning: Benefits of Traditional Toys",
      excerpt: "Why traditional toys and hands-on activities are essential for healthy child development in our digital age.",
      author: "Ahmed Hassan",
      date: "January 8, 2025",
      readTime: "3 min read",
      image: "https://i.ibb.co.com/QFDWpCf4/s-l1600.webp",
      category: "Parenting"
    },
    {
      id: 5,
      title: "Creative Storytelling with Picture Cards",
      excerpt: "How picture cards and story-building activities can enhance your child's language skills and imagination.",
      author: "Nadia Islam",
      date: "January 5, 2025",
      readTime: "4 min read",
      image: "https://i.ibb.co.com/RGMWJdwt/71zppz-Gon-RL-AC-SX679.jpg",
      category: "Creativity"
    },
    {
      id: 6,
      title: "Safety First: Choosing Non-Toxic Toys for Children",
      excerpt: "A comprehensive guide to selecting safe, non-toxic toys and what parents should look for when shopping.",
      author: "Dr. Rashida Begum",
      date: "January 3, 2025",
      readTime: "5 min read",
      image: "https://i.ibb.co.com/3mMvjKnV/71k8-US2-Ls3-L-SL1500.jpg",
      category: "Safety"
    }
  ];

  const categories = ["All", "Education", "Development", "STEM", "Parenting", "Creativity", "Safety"];

  return (
    <div className="py-8">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Our Blog</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Expert insights, parenting tips, and educational content to help you choose the best toys for your children&apos;s development.
        </p>
      </div>

      {/* Categories Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            className={`btn btn-sm ${category === "All" ? "btn-primary" : "btn-outline"}`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Featured Post */}
      <div className="mb-12">
        <div className="card lg:card-side bg-base-100 shadow-xl">
          <figure className="lg:w-1/2">
            <Image
              src={blogPosts[0].image}
              alt={blogPosts[0].title}
              width={600}
              height={400}
              className="w-full h-64 lg:h-full object-cover"
            />
          </figure>
          <div className="card-body lg:w-1/2">
            <div className="badge badge-primary mb-2">{blogPosts[0].category}</div>
            <h2 className="card-title text-2xl">{blogPosts[0].title}</h2>
            <p className="text-gray-600">{blogPosts[0].excerpt}</p>
            <div className="flex items-center gap-4 text-sm text-gray-500 mt-4">
              <span>By {blogPosts[0].author}</span>
              <span>•</span>
              <span>{blogPosts[0].date}</span>
              <span>•</span>
              <span>{blogPosts[0].readTime}</span>
            </div>
            <div className="card-actions justify-end mt-4">
              <button className="btn btn-primary">Read More</button>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.slice(1).map((post) => (
          <div key={post.id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition">
            <figure>
              <Image
                src={post.image}
                alt={post.title}
                width={400}
                height={250}
                className="w-full h-48 object-cover"
              />
            </figure>
            <div className="card-body">
              <div className="badge badge-outline mb-2">{post.category}</div>
              <h2 className="card-title text-lg">{post.title}</h2>
              <p className="text-sm text-gray-600 line-clamp-3">{post.excerpt}</p>
              
              <div className="flex items-center gap-2 text-xs text-gray-500 mt-3">
                <span>By {post.author}</span>
                <span>•</span>
                <span>{post.date}</span>
              </div>
              
              <div className="flex justify-between items-center mt-4">
                <span className="text-xs text-gray-500">{post.readTime}</span>
                <button className="btn btn-primary btn-sm">Read More</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Newsletter Subscription */}
      <div className="mt-16">
        <div className="card bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <div className="card-body text-center">
            <h2 className="card-title text-3xl justify-center mb-4">Stay Updated!</h2>
            <p className="mb-6">Subscribe to our blog newsletter for the latest parenting tips and educational insights.</p>
            <div className="join max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="input input-bordered join-item flex-1 text-black" 
              />
              <button className="btn btn-primary join-item">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;