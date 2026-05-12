import React, { useState } from 'react';
import blogPostsData from './data/posts.json';
import { 
  Settings, 
  Cpu, 
  Factory, 
  Wrench, 
  Gauge, 
  ChevronRight, 
  Search, 
  Menu, 
  X, 
  ArrowLeft, 
  Clock, 
  User 
} from 'lucide-react';

// --- MOCK DATA ---
const categories = ["All", "Machining", "Automation", "Materials", "Design"];

// 1. Define the Map FIRST
const iconMap = {
  Settings: <Settings className="w-12 h-12 text-white/50" />,
  Factory: <Factory className="w-12 h-12 text-white/50" />,
  Cpu: <Cpu className="w-12 h-12 text-white/50" />,
  Wrench: <Wrench className="w-12 h-12 text-white/50" />,
  Gauge: <Gauge className="w-12 h-12 text-white/50" />
};

// 2. Now create the blogPosts array using that map
const blogPosts = blogPostsData.map(post => ({
  ...post,
  icon: iconMap[post.iconName] || <Settings className="w-12 h-12 text-white/50" />
}))
export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  // Filter posts based on category and search
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogPosts[0];

  // --- COMPONENTS ---

  const Header = () => (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => setSelectedPost(null)}
          >
            <div className="bg-orange-600 p-2 rounded-lg">
              <Settings className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900 tracking-tight">MechForge<span className="text-orange-600">.</span></span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => setSelectedPost(null)} className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Home</button>
            <button onClick={() => {setSelectedPost(null); document.getElementById('articles').scrollIntoView({behavior: 'smooth'})}} className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Articles</button>
            <button className="text-slate-600 hover:text-orange-600 font-medium transition-colors">About</button>
            
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search topics..." 
                className="pl-10 pr-4 py-2 border border-slate-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 p-4 space-y-4 shadow-lg absolute w-full">
          <div className="relative w-full">
            <input 
              type="text" 
              placeholder="Search topics..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          </div>
          <button onClick={() => {setSelectedPost(null); setIsMobileMenuOpen(false);}} className="block w-full text-left text-slate-600 font-medium py-2">Home</button>
          <button onClick={() => {setSelectedPost(null); setIsMobileMenuOpen(false);}} className="block w-full text-left text-slate-600 font-medium py-2">Articles</button>
          <button className="block w-full text-left text-slate-600 font-medium py-2">About</button>
        </div>
      )}
    </header>
  );

  const ArticleView = ({ post }) => (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={() => setSelectedPost(null)}
        className="flex items-center text-sm font-medium text-slate-500 hover:text-orange-600 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to articles
      </button>

      <div className="mb-8">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-800 mb-4">
          {post.category}
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
          {post.title}
        </h1>
        
        <div className="flex flex-wrap items-center text-sm text-slate-500 gap-4 border-y border-slate-200 py-4">
          <div className="flex items-center">
            <User className="w-4 h-4 mr-2" />
            {post.author}
          </div>
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-2" />
            {post.date} • {post.readTime}
          </div>
        </div>
      </div>

      <div className={`w-full h-64 md:h-96 rounded-2xl bg-gradient-to-br ${post.gradient} flex items-center justify-center mb-10 shadow-lg`}>
        {post.icon}
      </div>

      <div className="prose prose-lg prose-slate max-w-none text-slate-700 leading-relaxed space-y-6">
        {post.content.split('\n\n').map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </div>
  );

  const HomeView = () => (
    <main className="animate-in fade-in duration-500">
      {/* Hero Section */}
      {!searchQuery && (
        <div className="relative bg-slate-900 text-white overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2 space-y-8">
              <div className="inline-flex items-center space-x-2 bg-slate-800/50 rounded-full px-4 py-1.5 border border-slate-700">
                <span className="flex h-2 w-2 rounded-full bg-orange-500"></span>
                <span className="text-sm font-medium text-slate-300">New manufacturing insights weekly</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
                Engineering the <br className="hidden md:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">Future of Making</span>
              </h1>
              <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
                Deep dives into CNC machining, industrial automation, material science, and the mechanical innovations driving tomorrow's factories.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => document.getElementById('articles').scrollIntoView({behavior: 'smooth'})} className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center">
                  Read Articles
                  <ChevronRight className="w-5 h-5 ml-1" />
                </button>
              </div>
            </div>
            
            {/* Featured Post Card in Hero */}
            <div className="md:w-1/2 w-full">
              <div 
                onClick={() => setSelectedPost(featuredPost)}
                className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden cursor-pointer hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-900/20 transition-all duration-300 group"
              >
                <div className={`h-48 bg-gradient-to-br ${featuredPost.gradient} flex items-center justify-center relative overflow-hidden`}>
                   <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                   {featuredPost.icon}
                </div>
                <div className="p-6 md:p-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-400">{featuredPost.category}</span>
                    <span className="text-xs text-slate-400 flex items-center"><Clock className="w-3 h-3 mr-1"/>{featuredPost.readTime}</span>
                  </div>
                  <h3 className="text-2xl font-bold group-hover:text-orange-400 transition-colors leading-tight">
                    {featuredPost.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div id="articles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Latest Insights</h2>
            <p className="text-slate-500 mt-2">Discover our newest articles and tutorials.</p>
          </div>
          
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category 
                    ? 'bg-slate-900 text-white shadow-md' 
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Article Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map(post => (
              <article 
                key={post.id} 
                onClick={() => setSelectedPost(post)}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col h-full group"
              >
                <div className={`h-48 bg-gradient-to-br ${post.gradient} flex items-center justify-center`}>
                  <div className="transform group-hover:scale-110 transition-transform duration-500">
                    {post.icon}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                      {post.category}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-6 flex-grow line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                    <span className="text-sm font-medium text-slate-900 flex items-center">
                       <User className="w-4 h-4 mr-2 text-slate-400" />
                       {post.author}
                    </span>
                    <span className="text-orange-600 text-sm font-semibold flex items-center group-hover:translate-x-1 transition-transform">
                      Read <ChevronRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-2xl border border-slate-200 border-dashed">
            <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">No articles found</h3>
            <p className="text-slate-500">Try adjusting your search or selecting a different category.</p>
            <button 
              onClick={() => {setSearchQuery(""); setActiveCategory("All");}}
              className="mt-6 text-orange-600 font-medium hover:text-orange-700"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </main>
  );

  const Footer = () => (
    <footer className="bg-slate-950 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-orange-600 p-1.5 rounded-md">
                <Settings className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">MechForge<span className="text-orange-600">.</span></span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm">
              Your premier source for insights, tutorials, and news in the mechanical engineering and manufacturing sectors.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><button className="hover:text-orange-500 transition-colors">Home</button></li>
              <li><button className="hover:text-orange-500 transition-colors">All Articles</button></li>
              <li><button className="hover:text-orange-500 transition-colors">About the Editor</button></li>
              <li><button className="hover:text-orange-500 transition-colors">Write for Us</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Subscribe</h4>
            <p className="text-slate-400 text-sm mb-4">Get the latest shop floor updates delivered to your inbox.</p>
            <div className="flex">
              <input type="email" placeholder="Email address" className="bg-slate-900 border border-slate-700 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:border-orange-500 w-full text-sm" />
              <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-r-lg font-medium transition-colors text-sm">Join</button>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} MechForge. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <button className="hover:text-white transition-colors">Twitter</button>
            <button className="hover:text-white transition-colors">LinkedIn</button>
            <button className="hover:text-white transition-colors">GitHub</button>
          </div>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      <Header />
      <div className="flex-grow">
        {selectedPost ? <ArticleView post={selectedPost} /> : <HomeView />}
      </div>
      <Footer />
    </div>
  );
}