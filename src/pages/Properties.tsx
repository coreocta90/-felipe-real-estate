import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Search, SlidersHorizontal, ChevronDown, Check, X, Building, BedDouble, Bath, Maximize2, MapPin } from "lucide-react";
import { propertiesData } from "../data";
import { Property } from "../types";

export default function Properties() {
  const [search, setSearch] = useState("");
  const [propertyType, setPropertyType] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<string>("all");
  const [minBeds, setMinBeds] = useState<string>("all");
  
  // Selected property for view details modal
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  // Filter properties based on states
  const filteredProperties = useMemo(() => {
    return propertiesData.filter((property) => {
      // Search matching address, title, or neighborhood
      const matchesSearch =
        property.title.toLowerCase().includes(search.toLowerCase()) ||
        property.neighborhood.toLowerCase().includes(search.toLowerCase()) ||
        property.address.toLowerCase().includes(search.toLowerCase());

      // Type matching
      const matchesType = propertyType === "all" || property.type === propertyType;

      // Bed matching
      const matchesBeds = minBeds === "all" || property.beds >= parseInt(minBeds);

      // Price matching
      let matchesPrice = true;
      if (priceRange !== "all") {
        const [min, max] = priceRange.split("-").map(Number);
        if (max) {
          matchesPrice = property.price >= min && property.price <= max;
        } else {
          matchesPrice = property.price >= min;
        }
      }

      return matchesSearch && matchesType && matchesBeds && matchesPrice;
    });
  }, [search, propertyType, priceRange, minBeds]);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySuccess(true);
    setTimeout(() => {
      setInquirySuccess(false);
      setSelectedProperty(null);
      setInquiryForm({ name: "", email: "", phone: "", message: "" });
    }, 2500);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="w-full min-h-screen bg-neutral-950 py-12 px-5 sm:px-8 md:px-12 font-sans text-white relative">
      {/* Subtle glowing mesh backgrounds for luxury art-gallery vibe */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#5E0ED7]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#5E0ED7]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center md:text-left mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center md:justify-start gap-3 mb-3"
          >
            <span className="w-8 h-[2px] bg-[#5E0ED7]" />
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#5E0ED7]">
              Felipe Diaz Exclusive
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-semibold tracking-widest uppercase mb-4"
          >
            Featured Properties
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/60 uppercase tracking-wider text-xs md:text-sm max-w-2xl leading-relaxed"
          >
            Discover your dream home in San Francisco's most desirable and iconic neighborhoods.
          </motion.p>
        </div>

        {/* Filter Controls Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-neutral-900/60 border border-white/10 p-5 rounded-2xl mb-12 backdrop-blur-md"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search input */}
            <div className="relative">
              <label className="block text-[10px] font-bold tracking-widest text-[#5E0ED7] uppercase mb-2">
                Search Location
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Address, neighborhood..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-neutral-950/80 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] text-white placeholder-white/45 transition-all"
                />
                <Search size={14} className="absolute left-3.5 top-3.5 text-white/45" />
              </div>
            </div>

            {/* Property Type Filter */}
            <div>
              <label className="block text-[10px] font-bold tracking-widest text-[#5E0ED7] uppercase mb-2">
                Property Type
              </label>
              <div className="relative">
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full bg-neutral-950/80 border border-white/10 rounded-xl py-3 px-4 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] text-white appearance-none transition-all cursor-pointer"
                >
                  <option value="all">All Types</option>
                  <option value="house">House</option>
                  <option value="condo">Condo</option>
                  <option value="estate">Estate</option>
                  <option value="penthouse">Penthouse</option>
                </select>
                <ChevronDown size={14} className="absolute right-3.5 top-3.5 text-white/45 pointer-events-none" />
              </div>
            </div>

            {/* Price Range Filter */}
            <div>
              <label className="block text-[10px] font-bold tracking-widest text-[#5E0ED7] uppercase mb-2">
                Price Range
              </label>
              <div className="relative">
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full bg-neutral-950/80 border border-white/10 rounded-xl py-3 px-4 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] text-white appearance-none transition-all cursor-pointer"
                >
                  <option value="all">Any Price</option>
                  <option value="0-2000000">Under $2,000,000</option>
                  <option value="2000000-3500000">$2,000,000 - $3,500,000</option>
                  <option value="3500000-5000000">$3,500,000 - $5,000,000</option>
                  <option value="5000000-10000000">$5,000,000+</option>
                </select>
                <ChevronDown size={14} className="absolute right-3.5 top-3.5 text-white/45 pointer-events-none" />
              </div>
            </div>

            {/* Bedrooms Filter */}
            <div>
              <label className="block text-[10px] font-bold tracking-widest text-[#5E0ED7] uppercase mb-2">
                Min Bedrooms
              </label>
              <div className="relative">
                <select
                  value={minBeds}
                  onChange={(e) => setMinBeds(e.target.value)}
                  className="w-full bg-neutral-950/80 border border-white/10 rounded-xl py-3 px-4 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] text-white appearance-none transition-all cursor-pointer"
                >
                  <option value="all">Any Bedrooms</option>
                  <option value="3">3+ Beds</option>
                  <option value="4">4+ Beds</option>
                  <option value="5">5+ Beds</option>
                </select>
                <ChevronDown size={14} className="absolute right-3.5 top-3.5 text-white/45 pointer-events-none" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Properties Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative transition-all duration-300 flex flex-col h-full"
              >
                {/* Image and Price Overlay */}
                <div className="relative h-64 overflow-hidden select-none">
                  <img
                    src={property.image}
                    alt={property.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-black/30 opacity-80" />
                  
                  {/* Price Tag (Top Right) */}
                  <div className="absolute top-4 right-4 bg-[#5E0ED7] text-white font-bold text-xs tracking-widest uppercase px-4 py-2 rounded-full shadow-lg">
                    {formatPrice(property.price)}
                  </div>

                  {/* Neighborhood badge */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white/90 text-[10px] font-semibold tracking-widest bg-black/50 backdrop-blur-md py-1.5 px-3 rounded-full">
                    <MapPin size={10} className="text-[#5E0ED7]" />
                    <span>{property.neighborhood}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="mb-2 text-white/40 text-[9px] font-bold tracking-[0.25em] uppercase flex items-center gap-1.5">
                    <Building size={10} />
                    <span>{property.type}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold uppercase tracking-widest mb-2 text-white group-hover:text-[#5E0ED7] transition-colors">
                    {property.title}
                  </h3>
                  
                  <p className="text-[11px] font-semibold tracking-wider text-white/50 uppercase mb-6 flex items-start gap-1">
                    <span className="text-white/30 select-none mt-0.5">•</span>
                    <span>{property.address}</span>
                  </p>

                  {/* Specs footer */}
                  <div className="grid grid-cols-3 border-t border-b border-white/5 py-4 mb-6 text-center">
                    <div className="flex flex-col items-center">
                      <BedDouble size={14} className="text-[#5E0ED7] mb-1.5" />
                      <span className="text-[12px] font-bold text-white">{property.beds} BEDS</span>
                    </div>
                    <div className="flex flex-col items-center border-l border-r border-white/5">
                      <Bath size={14} className="text-[#5E0ED7] mb-1.5" />
                      <span className="text-[12px] font-bold text-white">{property.baths} BATHS</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Maximize2 size={14} className="text-[#5E0ED7] mb-1.5" />
                      <span className="text-[12px] font-bold text-white">{property.sqft.toLocaleString()} SQFT</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => setSelectedProperty(property)}
                    className="w-full mt-auto bg-transparent hover:bg-[#5E0ED7] text-white hover:text-white border border-[#5E0ED7] py-3 text-center text-xs font-semibold tracking-[0.2em] uppercase rounded-xl transition-all duration-300 focus:outline-none"
                  >
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 bg-neutral-900/40 border border-white/10 rounded-2xl"
          >
            <p className="text-white/50 text-sm font-semibold tracking-widest uppercase mb-4">
              No luxury properties match your criteria.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setPropertyType("all");
                setPriceRange("all");
                setMinBeds("all");
              }}
              className="text-[#5E0ED7] hover:underline font-bold text-xs tracking-widest uppercase"
            >
              Reset Filters
            </button>
          </motion.div>
        )}
      </div>

      {/* Property Details & Booking Modal */}
      <AnimatePresence>
        {selectedProperty && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProperty(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-neutral-900 border border-white/10 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 font-sans text-white shadow-2xl flex flex-col md:flex-row"
            >
              {/* Left Side: Photo */}
              <div className="w-full md:w-1/2 relative h-64 md:h-auto min-h-[320px] select-none">
                <img
                  src={selectedProperty.image}
                  alt={selectedProperty.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
                <div className="absolute top-6 left-6 bg-[#5E0ED7] text-white font-bold text-xs tracking-widest uppercase px-4 py-2 rounded-full shadow-lg">
                  {formatPrice(selectedProperty.price)}
                </div>
                <div className="absolute bottom-6 left-6 text-white text-xs font-semibold tracking-widest uppercase bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full">
                  {selectedProperty.neighborhood}
                </div>
              </div>

              {/* Right Side: Details & Form */}
              <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col relative">
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProperty(null)}
                  className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close details"
                >
                  <X size={18} strokeWidth={2.5} />
                </button>

                <div className="mb-2 text-white/40 text-[9px] font-bold tracking-[0.25em] uppercase flex items-center gap-1.5">
                  <Building size={10} />
                  <span>{selectedProperty.type}</span>
                </div>

                <h2 className="text-2xl font-bold uppercase tracking-widest mb-1">
                  {selectedProperty.title}
                </h2>
                <p className="text-xs font-semibold tracking-wider text-white/50 uppercase mb-6 leading-relaxed">
                  {selectedProperty.address}
                </p>

                {/* Specs */}
                <div className="grid grid-cols-3 border-t border-b border-white/5 py-3 mb-6 text-center text-xs">
                  <div className="flex flex-col items-center">
                    <span className="text-[#5E0ED7] font-bold text-sm mb-0.5">{selectedProperty.beds}</span>
                    <span className="text-[10px] font-semibold text-white/40 tracking-widest uppercase">Beds</span>
                  </div>
                  <div className="flex flex-col items-center border-l border-r border-white/5">
                    <span className="text-[#5E0ED7] font-bold text-sm mb-0.5">{selectedProperty.baths}</span>
                    <span className="text-[10px] font-semibold text-white/40 tracking-widest uppercase">Baths</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[#5E0ED7] font-bold text-sm mb-0.5">{selectedProperty.sqft.toLocaleString()}</span>
                    <span className="text-[10px] font-semibold text-white/40 tracking-widest uppercase">Sq Ft</span>
                  </div>
                </div>

                {/* Inquiry Form */}
                {inquirySuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex-1 flex flex-col items-center justify-center text-center py-6"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#5E0ED7]/20 flex items-center justify-center text-[#5E0ED7] mb-4">
                      <Check size={24} strokeWidth={3} />
                    </div>
                    <p className="font-bold text-sm tracking-widest uppercase text-white mb-1">
                      Inquiry Sent Successfully
                    </p>
                    <p className="text-white/50 text-[10px] uppercase tracking-wider">
                      Felipe Diaz will contact you shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="flex flex-col gap-3.5">
                    <h3 className="text-xs font-bold tracking-widest uppercase text-[#5E0ED7]">
                      Request Exclusive Viewing
                    </h3>

                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                      className="w-full bg-neutral-950/80 border border-white/10 rounded-xl py-2.5 px-4 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] text-white"
                    />

                    <input
                      type="email"
                      required
                      placeholder="Your Email"
                      value={inquiryForm.email}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                      className="w-full bg-neutral-950/80 border border-white/10 rounded-xl py-2.5 px-4 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] text-white"
                    />

                    <input
                      type="tel"
                      required
                      placeholder="Your Phone"
                      value={inquiryForm.phone}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                      className="w-full bg-neutral-950/80 border border-white/10 rounded-xl py-2.5 px-4 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] text-white"
                    />

                    <textarea
                      required
                      rows={3}
                      placeholder={`I am interested in viewing ${selectedProperty.title}...`}
                      value={inquiryForm.message}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                      className="w-full bg-neutral-950/80 border border-white/10 rounded-xl py-2.5 px-4 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] text-white resize-none"
                    />

                    <button
                      type="submit"
                      className="w-full bg-[#5E0ED7] hover:bg-[#5E0ED7]/90 text-white py-3 rounded-xl text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 focus:outline-none cursor-pointer"
                    >
                      Schedule Viewing
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
