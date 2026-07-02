import { Link } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ChevronRight, Phone, Mail, MapPin, 
  ShieldCheck, Clock, PenTool, Award, ArrowRight, Star, ShoppingCart,
  Building2, Briefcase, Handshake, Home, Users, Eye, Filter
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

// --- Static Data ---
const categories = [
  {
    id: 'kitchens',
    name: 'Modular Kitchens',
    desc: 'Ergonomic, stylish, and highly functional kitchens tailored to your cooking style.',
    img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'wardrobes',
    name: 'Smart Wardrobes',
    desc: 'Maximize your storage with custom-built sliding and walk-in wardrobes.',
    img: 'https://images.unsplash.com/photo-1581375372547-75e143896507?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'living',
    name: 'Living & TV Units',
    desc: 'Contemporary entertainment units that blend seamlessly with your living space.',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'study',
    name: 'Study & Office',
    desc: 'Productive and clutter-free modular workstations for your home.',
    img: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

const features = [
  { icon: PenTool, title: 'Bespoke Design', desc: 'Customized to fit your exact floor plan and aesthetic preferences.' },
  { icon: ShieldCheck, title: 'Premium Materials', desc: 'High-density MR grade plywood and premium European hardware.' },
  { icon: Clock, title: '45-Day Delivery', desc: 'Factory-finished modules delivered and installed perfectly on time.' },
  { icon: Award, title: '10-Year Warranty', desc: 'Peace of mind with our comprehensive structural and hardware warranty.' }
];

const galleryImages = [
  'https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1505693314120-0d443867891c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
];

// --- Extended Portfolio Items for Interactive Gallery Modal ---
const portfolioItems = [
  { id: 1, category: 'kitchens', name: 'Scandinavian L-Shape Kitchen', desc: 'Birch ply detailing with soft-close Blum drawers.', img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 2, category: 'kitchens', name: 'Industrial Charcoal Island', desc: 'Matte black finishes paired with warm, overhead LED accents.', img: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 3, category: 'kitchens', name: 'Compact Parallel Utility Kitchen', desc: 'Designed to maximize counter space in modern apartments.', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 4, category: 'wardrobes', name: 'Walk-In Glass Wardrobe System', desc: 'Integrated sensor lighting with elegant anodized aluminum frames.', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 5, category: 'wardrobes', name: 'Sliding Mirror Wardrobe Set', desc: 'Floor-to-ceiling space-saver utilizing German-engineered rails.', img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 6, category: 'wardrobes', name: 'Modular Wooden Closet', desc: 'Premium oak finish with built-in digital safe and storage trays.', img: 'https://images.unsplash.com/photo-1558882224-cca166733365?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 7, category: 'living', name: 'Mid-Century Floating Entertainment Panel', desc: 'Clean cable management channels with a marble-texture backboard.', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 8, category: 'living', name: 'Minimalist Walnut TV Unit', desc: 'Low-profile design with push-to-open sliding drawers.', img: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 9, category: 'living', name: 'Luxury Console Showcase', desc: 'Glass shelving frames with dimmable ambient mood backlighting.', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 10, category: 'study', name: 'Executive Home Office Workstation', desc: 'Double workstation with cork board dividers and hidden hub storage.', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 11, category: 'study', name: 'Compact Corner Writing Desk', desc: 'Elegant, space-saving floating desk matching bedroom furniture.', img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 12, category: 'study', name: 'Corporate Office Fitout', desc: 'Ergonomic layouts configured for startup environments.', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
];

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Lead Order Modal State
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState('Modular Kitchens');
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [orderCustomerType, setOrderCustomerType] = useState('b2c'); 
  const [contactCustomerType, setContactCustomerType] = useState('b2c');

  // Interactive Expanded Gallery Modal State
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState('all');

  // Newsletter Subscription State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('idle'); // idle | loading | success | error
  const [newsletterError, setNewsletterError] = useState('');
  const [quoteForm, setQuoteForm] = useState({
    customerType: 'b2c',
    enquiryType: 'Modular Kitchen',
    companyName: '',
    fullName: '',
    phone: '',
    location: '',
    notes: ''
  });
  const [quoteError, setQuoteError] = useState('');
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [orderForm, setOrderForm] = useState({
    customerType: 'b2c',
    enquiryType: 'Modular Kitchens',
    companyName: '',
    fullName: '',
    phone: '',
    location: '',
    scaleOrArea: '',
    notes: ''
  });
  const [orderError, setOrderError] = useState('');
  const [orderLoading, setOrderLoading] = useState(false);

  // Handle Order Modal Trigger
  const openOrderModal = (productName = 'Modular Kitchens') => {
    setSelectedOrder(productName);
    setOrderForm({
      customerType: 'b2c',
      enquiryType: productName,
      companyName: '',
      fullName: '',
      phone: '',
      location: '',
      scaleOrArea: '',
      notes: ''
    });
    setIsOrderModalOpen(true);
    setOrderSubmitted(false);
    setOrderError('');
    setOrderLoading(false);
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    setQuoteLoading(true);
    setQuoteError('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/quotes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerType: contactCustomerType,
          enquiryType: quoteForm.enquiryType,
          companyName: quoteForm.companyName,
          fullName: quoteForm.fullName,
          phone: quoteForm.phone,
          location: quoteForm.location,
          notes: quoteForm.notes
        })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || 'Unable to submit quote request');
      }

      setQuoteSubmitted(true);
      setQuoteForm({
        customerType: contactCustomerType,
        enquiryType: quoteForm.enquiryType,
        companyName: '',
        fullName: '',
        phone: '',
        location: '',
        notes: ''
      });
    } catch (err) {
      setQuoteError(err.message || 'Unable to submit quote request. Please try again.');
    } finally {
      setQuoteLoading(false);
    }
  };

  // Handle Newsletter Subscription Submit
  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();

    const trimmedEmail = newsletterEmail.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmedEmail)) {
      setNewsletterStatus('error');
      setNewsletterError('Please enter a valid email address.');
      return;
    }

    setNewsletterStatus('loading');
    setNewsletterError('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/newsletter/subscriptions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || 'Subscription failed');
      }

      setNewsletterStatus('success');
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterStatus('error');
      setNewsletterError(err.message || 'Something went wrong. Please try again later.');
    }
  };

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    setOrderLoading(true);
    setOrderError('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerType: orderCustomerType,
          enquiryType: orderForm.enquiryType,
          companyName: orderForm.companyName,
          fullName: orderForm.fullName,
          phone: orderForm.phone,
          location: orderForm.location,
          scaleOrArea: orderForm.scaleOrArea,
          notes: orderForm.notes
        })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || 'Unable to submit request');
      }

      setOrderSubmitted(true);
    } catch (err) {
      setOrderError(err.message || 'Unable to submit request. Please try again.');
    } finally {
      setOrderLoading(false);
    }
  };

  // Scroll Event Listener for Navbar styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter portfolio images dynamically
  const filteredPortfolio = galleryFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === galleryFilter);

  return (
    <div className="font-sans text-stone-800 bg-stone-50 min-h-screen">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <span className={`text-2xl font-extrabold tracking-tight ${scrolled ? 'text-stone-900' : 'text-white'}`}>
                MODULA<span className="text-amber-500">.</span>
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#home" className={`text-sm font-medium hover:text-amber-500 transition-colors ${scrolled ? 'text-stone-600' : 'text-stone-100'}`}>Home</a>
              <a href="#products" className={`text-sm font-medium hover:text-amber-500 transition-colors ${scrolled ? 'text-stone-600' : 'text-stone-100'}`}>Products</a>
              <a href="#b2b" className={`text-sm font-medium hover:text-amber-500 transition-colors ${scrolled ? 'text-stone-600' : 'text-stone-100'}`}>B2B Partners</a>
              <a href="#features" className={`text-sm font-medium hover:text-amber-500 transition-colors ${scrolled ? 'text-stone-600' : 'text-stone-100'}`}>Why Us</a>
              <a href="#gallery" className={`text-sm font-medium hover:text-amber-500 transition-colors ${scrolled ? 'text-stone-600' : 'text-stone-100'}`}>Gallery</a>
              <button onClick={() => openOrderModal()} className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors shadow-md">
                <ShoppingCart size={16} /> Order Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`${scrolled ? 'text-stone-900' : 'text-white'}`}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg border-t border-stone-100">
            <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
              <a href="#home" className="block px-3 py-3 text-base font-medium text-stone-800 hover:bg-stone-50 rounded-md" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#products" className="block px-3 py-3 text-base font-medium text-stone-800 hover:bg-stone-50 rounded-md" onClick={() => setIsMenuOpen(false)}>Products</a>
              <a href="#b2b" className="block px-3 py-3 text-base font-medium text-stone-800 hover:bg-stone-50 rounded-md" onClick={() => setIsMenuOpen(false)}>B2B Partners</a>
              <a href="#features" className="block px-3 py-3 text-base font-medium text-stone-800 hover:bg-stone-50 rounded-md" onClick={() => setIsMenuOpen(false)}>Why Us</a>
              <a href="#gallery" className="block px-3 py-3 text-base font-medium text-stone-800 hover:bg-stone-50 rounded-md" onClick={() => setIsMenuOpen(false)}>Gallery</a>
              <button onClick={() => { setIsMenuOpen(false); openOrderModal(); }} className="w-full mt-4 flex items-center justify-center gap-2 px-3 py-3 text-base font-medium text-white bg-amber-600 hover:bg-amber-700 rounded-md">
                <ShoppingCart size={18} /> Order Now
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")' }}
        >
          <div className="absolute inset-0 bg-stone-900/60" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm mb-4 block">
            Premium Modular Interiors For Homes & Businesses
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            Design Your Dream Space <br className="hidden md:block"/> Or Scale Your Projects.
          </h1>
          <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto font-light">
            Elevate residential spaces with intelligent modular kitchens and wardrobes, or partner with us for high-volume, precision manufacturing.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#products" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all shadow-lg hover:shadow-amber-500/30 flex items-center justify-center">
              <Home className="mr-2" size={20} /> For Homeowners
            </a>
            <a href="#b2b" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full text-lg font-medium transition-all flex items-center justify-center">
              <Building2 className="mr-2" size={20} /> Business Partners
            </a>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Our Modular Solutions</h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mb-6"></div>
            <p className="text-stone-600 max-w-2xl mx-auto text-lg">
              From culinary havens to organized sanctuaries, discover our range of customizable modular furniture designed for modern living.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((cat) => (
              <div key={cat.id} className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col">
                <div className="aspect-w-4 aspect-h-5 w-full h-[400px]">
                  <img 
                    src={cat.img} 
                    alt={cat.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/95 via-stone-900/60 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{cat.name}</h3>
                  <p className="text-stone-200 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0 line-clamp-3">
                    {cat.desc}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span 
                      onClick={() => {
                        setGalleryFilter(cat.id);
                        setIsGalleryModalOpen(true);
                      }}
                      className="text-amber-400 font-medium flex items-center text-sm hover:text-amber-300 cursor-pointer"
                    >
                      View Gallery <ArrowRight size={16} className="ml-1" />
                    </span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); openOrderModal(cat.name); }}
                      className="bg-amber-600 hover:bg-amber-500 text-white px-5 py-2 rounded-lg text-sm font-bold transition-colors shadow-lg"
                    >
                      Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B Section */}
      <section id="b2b" className="py-24 bg-stone-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm mb-2 block">
              B2B & Commercial
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Partner With Industry Experts</h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mb-6"></div>
            <p className="text-stone-300 max-w-2xl mx-auto text-lg">
              Reliable, high-capacity modular manufacturing for builders, architects, and dealers. Scale your business with our state-of-the-art production facility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-stone-800/50 border border-stone-700 p-8 rounded-2xl hover:bg-stone-800 transition-colors shadow-lg">
              <Building2 className="text-amber-500 mb-6" size={40} />
              <h3 className="text-xl font-bold mb-3">Builders & Developers</h3>
              <p className="text-stone-400 leading-relaxed mb-6">
                End-to-end interior execution for multi-unit residential projects. Consistent quality, timely delivery, and dedicated project managers.
              </p>
              <button onClick={() => { setOrderCustomerType('b2b'); openOrderModal('Bulk Builder Project'); }} className="text-amber-400 font-medium flex items-center hover:text-amber-300">
                Discuss Project <ArrowRight size={16} className="ml-2" />
              </button>
            </div>
            <div className="bg-stone-800/50 border border-stone-700 p-8 rounded-2xl hover:bg-stone-800 transition-colors shadow-lg">
              <Briefcase className="text-amber-500 mb-6" size={40} />
              <h3 className="text-xl font-bold mb-3">Architects & Designers</h3>
              <p className="text-stone-400 leading-relaxed mb-6">
                Turn your intricate designs into reality. We offer bespoke manufacturing with premium materials and hardware to match your exact vision.
              </p>
              <button onClick={() => { setOrderCustomerType('b2b'); openOrderModal('Architect Partnership'); }} className="text-amber-400 font-medium flex items-center hover:text-amber-300">
                Partner With Us <ArrowRight size={16} className="ml-2" />
              </button>
            </div>
            <div className="bg-stone-800/50 border border-stone-700 p-8 rounded-2xl hover:bg-stone-800 transition-colors shadow-lg">
              <Handshake className="text-amber-500 mb-6" size={40} />
              <h3 className="text-xl font-bold mb-3">Dealer Network</h3>
              <p className="text-stone-400 leading-relaxed mb-6">
                Expand your retail offerings with our premium modular range. Attractive margins, white-label options, and comprehensive marketing support.
              </p>
              <button onClick={() => { setOrderCustomerType('b2b'); openOrderModal('Dealer Enquiry'); }} className="text-amber-400 font-medium flex items-center hover:text-amber-300">
                Become a Dealer <ArrowRight size={16} className="ml-2" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="features" className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            <div className="lg:w-1/2">
              <span className="text-amber-600 font-semibold tracking-wider uppercase text-sm mb-2 block">
                The Modula Advantage
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6">
                Crafting Spaces with Uncompromising Quality
              </h2>
              <p className="text-stone-600 text-lg mb-10">
                We don't just build furniture; we engineer lifestyle solutions. Our state-of-the-art manufacturing facility ensures millimetric precision, while our expert designers bring your vision to life.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-white shadow-sm flex items-center justify-center text-amber-600">
                        <feature.icon size={24} />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-stone-900 mb-1">{feature.title}</h4>
                      <p className="text-stone-600 text-sm leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 relative">
              <div className="aspect-square rounded-full overflow-hidden absolute top-0 right-0 w-2/3 h-2/3 -translate-y-12 translate-x-12 bg-amber-100 -z-10 blur-3xl opacity-50"></div>
              <img 
                src="https://images.unsplash.com/photo-1556156653-e5a7c69cc263?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Craftsmanship" 
                className="rounded-2xl shadow-2xl relative z-10 w-full object-cover"
              />
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl z-20 flex items-center gap-4">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                  <Star size={32} fill="currentColor" />
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-stone-900">4.9/5</div>
                  <div className="text-sm text-stone-500 font-medium">Customer Rating</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Design Inspiration</h2>
              <div className="w-20 h-1 bg-amber-500 rounded-full mb-4"></div>
              <p className="text-stone-600 max-w-xl">
                Browse through our recent installations and find the perfect aesthetic for your home.
              </p>
            </div>
            
            {/* Desktop Button: Triggers Full Interactive Gallery Modal */}
            <button 
              onClick={() => { setGalleryFilter('all'); setIsGalleryModalOpen(true); }}
              className="hidden md:flex items-center text-amber-600 font-bold hover:text-amber-700 transition-colors gap-1 border border-amber-200 hover:border-amber-500 px-6 py-3 rounded-full shadow-sm hover:shadow-md"
            >
              View All Projects <ArrowRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((src, idx) => (
              <div 
                key={idx} 
                onClick={() => { setGalleryFilter('all'); setIsGalleryModalOpen(true); }}
                className="group relative overflow-hidden rounded-xl h-64 sm:h-80 cursor-zoom-in shadow-md"
              >
                <img 
                  src={src} 
                  alt={`Gallery Image ${idx + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/30 transition-colors duration-300 flex items-center justify-center">
                  <Eye className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={32} />
                </div>
              </div>
            ))}
          </div>
          
          {/* Mobile Button: Triggers Full Interactive Gallery Modal */}
          <button 
            onClick={() => { setGalleryFilter('all'); setIsGalleryModalOpen(true); }}
            className="mt-8 w-full md:hidden flex justify-center items-center text-amber-600 font-bold hover:text-amber-700 transition-colors py-4 bg-amber-50 rounded-xl gap-2 shadow-sm"
          >
            View All Projects <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Call to Action & Contact */}
      <section id="contact" className="bg-stone-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col lg:flex-row gap-12 items-center">
            
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
                Ready to transform your space?
              </h2>
              <p className="text-stone-600 mb-8 text-lg">
                Book a free design consultation with our experts. We'll help you plan, visualize, and execute your dream interior.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-stone-500 font-medium">Call Us Now</div>
                    <div className="text-lg font-bold text-stone-900">+91 98765 43210</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-stone-500 font-medium">Email Us</div>
                    <div className="text-lg font-bold text-stone-900">design@modula.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-stone-500 font-medium">Experience Center</div>
                    <div className="text-lg font-bold text-stone-900">Baner, Pune, Maharashtra</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 w-full">
              <form onSubmit={handleQuoteSubmit} className="bg-stone-50 p-6 md:p-8 rounded-2xl border border-stone-200">
                <h3 className="text-2xl font-bold text-stone-900 mb-6">Request a Quote</h3>
                
                {/* B2C / B2B Toggle */}
                <div className="flex p-1 bg-stone-200/60 rounded-xl mb-6">
                  <button 
                    type="button"
                    onClick={() => {
                      setContactCustomerType('b2c');
                      setQuoteForm((prev) => ({ ...prev, customerType: 'b2c' }));
                    }}
                    className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex justify-center items-center gap-2 ${contactCustomerType === 'b2c' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
                  >
                    <Home size={16} /> Individual / Home
                  </button>
                  <button 
                    type="button"
                    onClick={() => {
                      setContactCustomerType('b2b');
                      setQuoteForm((prev) => ({ ...prev, customerType: 'b2b' }));
                    }}
                    className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex justify-center items-center gap-2 ${contactCustomerType === 'b2b' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
                  >
                    <Briefcase size={16} /> Business / Bulk
                  </button>
                </div>

                {quoteSubmitted ? (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
                    Thank you! Your quote request has been received and our team will contact you shortly.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {contactCustomerType === 'b2b' && (
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Company / Firm Name</label>
                        <input
                          type="text"
                          value={quoteForm.companyName}
                          onChange={(e) => setQuoteForm((prev) => ({ ...prev, companyName: e.target.value }))}
                          className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-shadow"
                          placeholder="e.g. Acme Builders Pvt Ltd"
                        />
                      </div>
                    )}
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={quoteForm.fullName}
                        onChange={(e) => setQuoteForm((prev) => ({ ...prev, fullName: e.target.value }))}
                        className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-shadow"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={quoteForm.phone}
                          onChange={(e) => setQuoteForm((prev) => ({ ...prev, phone: e.target.value }))}
                          className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-shadow"
                          placeholder="+91"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">City</label>
                        <input
                          type="text"
                          required
                          value={quoteForm.location}
                          onChange={(e) => setQuoteForm((prev) => ({ ...prev, location: e.target.value }))}
                          className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-shadow"
                          placeholder="Pune"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1">Interested In</label>
                      <select
                        value={quoteForm.enquiryType}
                        onChange={(e) => setQuoteForm((prev) => ({ ...prev, enquiryType: e.target.value }))}
                        className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-shadow bg-white"
                      >
                        {contactCustomerType === 'b2c' ? (
                          <>
                            <option value="Modular Kitchen">Modular Kitchen</option>
                            <option value="Wardrobes">Wardrobes</option>
                            <option value="Full Home Interior">Full Home Interior</option>
                            <option value="TV Unit / Other">TV Unit / Other</option>
                          </>
                        ) : (
                          <>
                            <option value="Bulk Residential Project">Bulk Residential Project</option>
                            <option value="Architectural Partnership">Architectural Partnership</option>
                            <option value="Dealership Enquiry">Dealership Enquiry</option>
                            <option value="Commercial Office Fit-outs">Commercial Office Fit-outs</option>
                          </>
                        )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1">Project Notes</label>
                      <textarea
                        value={quoteForm.notes}
                        onChange={(e) => setQuoteForm((prev) => ({ ...prev, notes: e.target.value }))}
                        className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-shadow resize-none"
                        rows="3"
                        placeholder="Tell us about your requirements"
                      />
                    </div>
                    {quoteError && <p className="text-sm text-red-600">{quoteError}</p>}
                    <button disabled={quoteLoading} type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-lg mt-4 transition-colors disabled:opacity-70">
                      {quoteLoading ? 'Submitting...' : 'Submit Request'}
                    </button>
                  </div>
                )}
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-1">
              <span className="text-2xl font-extrabold tracking-tight text-white mb-4 block">
                MODULA<span className="text-amber-500">.</span>
              </span>
              <p className="text-sm leading-relaxed mb-4">
                Transforming houses into dream homes with our intelligent, aesthetic, and durable modular interior solutions.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-amber-500 transition-colors">About Us</a></li>
                <li><a href="#products" className="hover:text-amber-500 transition-colors">Modular Kitchens</a></li>
                <li><a href="#products" className="hover:text-amber-500 transition-colors">Wardrobes</a></li>
                <li><a href="#gallery" className="hover:text-amber-500 transition-colors">Inspiration Gallery</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-amber-500 transition-colors">Warranty Info</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Material Guide</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Maintenance Tips</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">FAQs</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Newsletter</h4>
              <p className="text-sm mb-4">Subscribe for design tips and exclusive offers.</p>

              {newsletterStatus === 'success' ? (
                <p className="text-sm text-amber-400 font-medium flex items-center gap-2">
                  <ShieldCheck size={16} /> Thanks for subscribing!
                </p>
              ) : (
                <form onSubmit={handleNewsletterSubmit} noValidate>
                  <div className="flex">
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterStatus === 'error') {
                          setNewsletterStatus('idle');
                          setNewsletterError('');
                        }
                      }}
                      placeholder="Your email"
                      disabled={newsletterStatus === 'loading'}
                      className="bg-stone-800 border-none text-white px-4 py-2 rounded-l-md w-full focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:opacity-60"
                    />
                    <button
                      type="submit"
                      disabled={newsletterStatus === 'loading'}
                      className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-r-md transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center min-w-[44px]"
                    >
                      {newsletterStatus === 'loading' ? (
                        <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      ) : (
                        <ArrowRight size={18} />
                      )}
                    </button>
                  </div>
                  {newsletterStatus === 'error' && (
                    <p className="text-xs text-red-400 mt-2">{newsletterError}</p>
                  )}
                </form>
              )}
            </div>
          </div>
          
          <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>&copy; {new Date().getFullYear()} Modula Interiors. All rights reserved.</p>
            <div className="flex space-x-4">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* --- DESIGN INSPIRATION INTERACTIVE GALLERY MODAL --- */}
      {isGalleryModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-6">
          {/* Blurred Backdrop */}
          <div 
            className="absolute inset-0 bg-stone-900/80 backdrop-blur-md transition-opacity"
            onClick={() => setIsGalleryModalOpen(false)}
          ></div>

          {/* Modal Container */}
          <div className="relative bg-stone-50 rounded-2xl shadow-2xl w-full max-w-6xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-stone-200 bg-white">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-stone-900 flex items-center gap-2">
                  <Filter className="text-amber-600" size={24} /> Design Catalog
                </h3>
                <p className="text-xs text-stone-500 mt-1">Explore our fully completed interior setups and custom builds</p>
              </div>
              <button 
                onClick={() => setIsGalleryModalOpen(false)}
                className="text-stone-400 hover:text-stone-700 transition-colors p-2 bg-stone-100 rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            {/* Filter Tabs Sub-Header */}
            <div className="bg-white border-b border-stone-200 px-6 py-3 flex gap-2 overflow-x-auto scrollbar-none">
              {[
                { id: 'all', name: 'All Work' },
                { id: 'kitchens', name: 'Kitchens' },
                { id: 'wardrobes', name: 'Wardrobes' },
                { id: 'living', name: 'Living & TV' },
                { id: 'study', name: 'Workspaces' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setGalleryFilter(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${galleryFilter === tab.id ? 'bg-amber-600 text-white shadow-md' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
                >
                  {tab.name}
                </button>
              ))}
            </div>

            {/* Modal Content - Scrollable Grid */}
            <div className="p-6 overflow-y-auto bg-stone-50 flex-1">
              {filteredPortfolio.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-stone-500">No projects found in this category.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPortfolio.map((item) => (
                    <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-stone-200 flex flex-col h-full group">
                      <div className="relative aspect-video w-full overflow-hidden bg-stone-100">
                        <img 
                          src={item.img} 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-[10px] uppercase font-extrabold tracking-wider text-stone-800 px-2.5 py-1 rounded-full shadow-sm">
                          {item.category}
                        </span>
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <h4 className="text-md font-bold text-stone-900 mb-1.5">{item.name}</h4>
                        <p className="text-xs text-stone-500 leading-relaxed mb-4 flex-1">{item.desc}</p>
                        
                        <div className="flex gap-2 pt-3 border-t border-stone-100 mt-auto">
                          <button 
                            onClick={() => {
                              setIsGalleryModalOpen(false);
                              openOrderModal(item.name);
                            }}
                            className="w-full py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-lg transition-all text-center flex items-center justify-center gap-1 shadow-sm"
                          >
                            <ShoppingCart size={12} /> Order Style
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-5 border-t border-stone-200 bg-white flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="text-xs text-stone-500 font-medium">Showing {filteredPortfolio.length} premium design options</span>
              <button 
                onClick={() => setIsGalleryModalOpen(false)}
                className="w-full sm:w-auto px-6 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold rounded-lg transition-colors"
              >
                Close Catalog
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Interactive Order Modal */}
      {isOrderModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6">
          {/* Blur Backdrop */}
          <div 
            className="absolute inset-0 bg-stone-900/70 backdrop-blur-sm transition-opacity"
            onClick={() => setIsOrderModalOpen(false)}
          ></div>
          
          {/* Modal Card */}
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between p-6 border-b border-stone-100 bg-stone-50">
              <h3 className="text-xl md:text-2xl font-bold text-stone-900 flex items-center gap-2">
                <ShoppingCart className="text-amber-600" /> Start Your Order
              </h3>
              <button 
                onClick={() => setIsOrderModalOpen(false)}
                className="text-stone-400 hover:text-stone-700 transition-colors p-1 bg-white rounded-full shadow-sm"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              {orderSubmitted ? (
                <div className="text-center py-12 px-4">
                  <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                    <ShieldCheck size={40} />
                  </div>
                  <h4 className="text-2xl font-extrabold text-stone-900 mb-3">Request Received!</h4>
                  <p className="text-stone-600 leading-relaxed">
                    Thank you for your interest. Our modular design team will contact you within 24 hours to review your requirements and finalize your personalized quote.
                  </p>
                  <button 
                    onClick={() => setIsOrderModalOpen(false)}
                    className="mt-8 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold py-3 px-8 rounded-full transition-colors"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <>
                  <p className="text-stone-600 text-sm mb-6">
                    Configure your order below. A specialist will reach out to confirm measurements and provide a 3D mockup before any payment is required.
                  </p>
                  
                  {/* B2C / B2B Toggle for Order Modal */}
                  <div className="flex p-1 bg-stone-200/60 rounded-xl mb-6">
                    <button 
                      type="button"
                      onClick={() => setOrderCustomerType('b2c')}
                      className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex justify-center items-center gap-2 ${orderCustomerType === 'b2c' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
                    >
                      <Home size={16} /> Homeowner
                    </button>
                    <button 
                      type="button"
                      onClick={() => setOrderCustomerType('b2b')}
                      className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex justify-center items-center gap-2 ${orderCustomerType === 'b2b' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
                    >
                      <Building2 size={16} /> Business Partner
                    </button>
                  </div>

                  <form 
                    className="space-y-5" 
                    onSubmit={handleOrderSubmit}
                  >
                    <div>
                      <label className="block text-sm font-bold text-stone-700 mb-2">{orderCustomerType === 'b2b' ? 'Enquiry Type' : 'Selected Module'}</label>
                      <select 
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none bg-stone-50/50 font-medium text-stone-900 transition-all cursor-pointer"
                        value={selectedOrder}
                        onChange={(e) => {
                          setSelectedOrder(e.target.value);
                          setOrderForm((prev) => ({ ...prev, enquiryType: e.target.value }));
                        }}
                      >
                        {orderCustomerType === 'b2c' ? (
                          <>
                            {categories.map(cat => (
                              <option key={cat.id} value={cat.name}>{cat.name}</option>
                            ))}
                            <option value="Custom Full Home">Custom Full Home Interior</option>
                            {/* Dynamically append portfolio selections if opened from extended designs */}
                            {!categories.some(cat => cat.name === selectedOrder) && (
                              <option value={selectedOrder}>{selectedOrder}</option>
                            )}
                          </>
                        ) : (
                          <>
                            <option value="Bulk Builder Project">Bulk Builder Project</option>
                            <option value="Architect Partnership">Architect Partnership</option>
                            <option value="Dealer Enquiry">Dealer Enquiry</option>
                            <option value="Other Business">Other Business Requirement</option>
                          </>
                        )}
                      </select>
                    </div>

                    {orderCustomerType === 'b2b' && (
                      <div>
                        <label className="block text-sm font-bold text-stone-700 mb-2">Company / Firm Name</label>
                        <input
                          required
                          type="text"
                          value={orderForm.companyName}
                          onChange={(e) => setOrderForm((prev) => ({ ...prev, companyName: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none bg-stone-50/50 transition-all"
                          placeholder="e.g. Global Designs LLP"
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-bold text-stone-700 mb-2">Full Name</label>
                        <input
                          required
                          type="text"
                          value={orderForm.fullName}
                          onChange={(e) => setOrderForm((prev) => ({ ...prev, fullName: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none bg-stone-50/50 transition-all"
                          placeholder="e.g. John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-stone-700 mb-2">Phone Number</label>
                        <input
                          required
                          type="tel"
                          value={orderForm.phone}
                          onChange={(e) => setOrderForm((prev) => ({ ...prev, phone: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none bg-stone-50/50 transition-all"
                          placeholder="+91"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-stone-700 mb-2">{orderCustomerType === 'b2b' ? 'Project Location / City' : 'Delivery Location / Address'}</label>
                      <input
                        required
                        type="text"
                        value={orderForm.location}
                        onChange={(e) => setOrderForm((prev) => ({ ...prev, location: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none bg-stone-50/50 transition-all"
                        placeholder="Enter your city or full address"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-stone-700 mb-2">{orderCustomerType === 'b2b' ? 'Approx. Number of Units / Scale' : 'Room Area (Approx. Sq.ft)'}</label>
                      <input
                        type="text"
                        value={orderForm.scaleOrArea}
                        onChange={(e) => setOrderForm((prev) => ({ ...prev, scaleOrArea: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none bg-stone-50/50 transition-all"
                        placeholder={orderCustomerType === 'b2b' ? "e.g., 50 Kitchens" : "e.g., 200"}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-stone-700 mb-2">Additional Notes</label>
                      <textarea
                        rows="3"
                        value={orderForm.notes}
                        onChange={(e) => setOrderForm((prev) => ({ ...prev, notes: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none resize-none bg-stone-50/50 transition-all"
                        placeholder="Any specific material preferences, colors, or layout ideas?"
                      ></textarea>
                    </div>
                    
                    {orderError && (
                      <p className="text-sm text-red-600">{orderError}</p>
                    )}

                    <div className="pt-2">
                      <button disabled={orderLoading} type="submit" className="w-full bg-stone-900 hover:bg-stone-800 text-white font-bold py-4 rounded-xl transition-all hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-70">
                        {orderLoading ? 'Submitting...' : <>Submit Order Request <ArrowRight size={18} /></>}
                      </button>
                      <p className="text-center text-xs font-medium text-stone-500 mt-4 flex items-center justify-center gap-1">
                        <ShieldCheck size={14} /> 100% Free Consultation. No upfront payment.
                      </p>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}