"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Music, Sparkles, Phone, Mail, Instagram, Star } from "lucide-react"
import { useState } from "react"

export default function MaaNoGarbo2025() {
  const [showMoreSections, setShowMoreSections] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  const handleKnowMore = () => {
    setShowMoreSections(true)
    // Scroll to the experience section after showing more sections
    setTimeout(() => {
      scrollToSection("experience")
    }, 100)
  }

  const artists = [
    {
      name: "Ashita & Amip Prajapati",
      day: "Day 1",
      date: "Oct 3, 2025",
      specialty: "Folk Fusion",
      description: "Dynamic duo bringing modern twist to traditional Garba melodies",
      image: "/placeholder.jpg",
      video: "/placeholder.jpg",
    },
    {
      day: "Day 2",
      date: "23rd Sept",
      name: "Himali Vyas Naik",
      image: "/himali-vyas-naik.png",
      specialty: "Classical & Folk",
      description: "Renowned classical singer with expertise in traditional Garba",
      video: "/videos/himali-vyas-performance.mp4",
    },
    {
      day: "Day 3",
      date: "24th Sept",
      name: "Devang Patel",
      image: "/devang-patel-singer.png",
      specialty: "Contemporary Folk",
      description: "Popular contemporary folk artist with modern Garba interpretations",
      video: "/videos/devang-patel-performance.mp4",
    },
    {
      day: "Day 4",
      date: "25th Sept",
      name: "Aarif Mir",
      image: "/aarif-mir-singer.png",
      specialty: "Sufi & Folk",
      description: "Soulful Sufi singer bringing spiritual depth to Garba music",
      video: "/videos/aarif-mir-performance.mp4",
    },
    {
      day: "Day 5",
      date: "26th Sept",
      name: "Taarika Joshi",
      image: "/taarika-joshi-singer.png",
      specialty: "Folk & Devotional",
      description: "Rising star in devotional and folk music with powerful vocals",
      video: "/videos/taarika-joshi-performance.mp4",
    },
    {
      day: "Day 6",
      date: "27th Sept",
      name: "Khushbu Asodiya",
      image: "/khushbu-asodiya-singer.png",
      specialty: "Traditional Folk",
      description: "Traditional folk singer preserving authentic Gujarati music",
      video: "/videos/khushbu-asodiya-performance.mp4",
    },
    {
      day: "Day 7",
      date: "28th Sept",
      name: "Kamlesh Barot",
      image: "/kamlesh-barot-singer.png",
      specialty: "Garba Specialist",
      description: "Expert Garba performer with decades of experience",
      video: "/videos/kamlesh-barot-performance.mp4",
    },
    {
      day: "Day 8",
      date: "29th Sept",
      name: "Mihir Jani",
      image: "/mihir-jani-singer.png",
      specialty: "Modern Folk",
      description: "Contemporary folk artist blending tradition with innovation",
      video: "/videos/mihir-jani-performance.mp4",
    },
    {
      day: "Day 9",
      date: "30th Sept",
      name: "Sonu Charan",
      image: "/sonu-charan-singer.png",
      specialty: "Folk & Bhajan",
      description: "Versatile singer known for both folk and devotional music",
      video: "/videos/sonu-charan-performance.mp4",
    },
    {
      day: "Day 10",
      date: "1st Oct",
      name: "Arvind Vegda",
      image: "/placeholder.jpg",
      specialty: "Traditional & Spiritual",
      description: "Master of traditional music providing spiritual conclusion",
      video: "/placeholder.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      <nav className="sticky top-0 z-50 bg-[#651d1c] text-white shadow-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#651d1c] font-bold text-lg">મા</span>
              </div>
              <div>
                <div className="text-xl font-bold">Maa No Garbo</div>
                <div className="text-xs opacity-80">22nd Sept - 1st Oct</div>
              </div>
            </motion.div>

            <div className="hidden md:flex items-center space-x-6">
              {[
                { name: "Home", id: "home" },
                { name: "About", id: "about" },
                { name: "Artists", id: "artists" },
                { name: "Gallery", id: "gallery" },
                { name: "Contact", id: "contact" },
              ].map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                >
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-white hover:text-yellow-200 transition-colors text-sm font-medium cursor-pointer"
                  >
                    {item.name}
                  </button>
                </motion.div>
              ))}

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-bold px-8 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-gray-200">
                  🎫 Book Tickets
                </Button>
              </motion.div>
            </div>

            <div className="md:hidden">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="sm"
                  className="bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-bold px-4 py-1 rounded-full border border-gray-300"
                >
                  Book Tickets
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </nav>

      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#651d1c] via-red-800 to-red-900"
      >
        <div className="absolute inset-0 opacity-20">
          <img src="/garba-celebration.png" alt="Garba Background" className="w-full h-full object-cover" />
        </div>

        <div className="absolute inset-0">
          <motion.div
            className="absolute bottom-10 left-10 w-32 h-32 opacity-30"
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-current">
              <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none" />
              <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1" fill="none" />
              <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="1" fill="none" />
            </svg>
          </motion.div>

          <motion.div
            className="absolute top-20 right-20 w-24 h-24 opacity-20"
            animate={{
              rotate: [0, -15, 15, 0],
              y: [0, -10, 10, 0],
            }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full text-yellow-300 fill-current">
              <path d="M50 10 L60 40 L90 40 L70 60 L80 90 L50 70 L20 90 L30 60 L10 40 L40 40 Z" />
            </svg>
          </motion.div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-4">Late night to Sunrise ready?</h1>
            <p className="text-xl md:text-2xl opacity-90 mb-8">Because we are...</p>

            <div className="bg-white/20 backdrop-blur-sm rounded-full px-8 py-4 inline-block mb-6">
              <div className="flex items-center gap-4 text-lg font-semibold">
                <span>22nd Sept</span>
                <span>-</span>
                <span>1st Oct</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-8"
          >
            <div className="text-lg mb-2">Venue:</div>
            <div className="text-2xl font-bold">Shree Radhe Farm, Ahmedabad</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Button
              size="lg"
              className="bg-white text-[#651d1c] hover:bg-yellow-100 text-xl px-12 py-6 rounded-full font-bold shadow-2xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Tickets
            </Button>
          </motion.div>
        </div>
      </section>

      <section id="about" className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-[#651d1c] text-center">About Maa No Garbo 2025</h2>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <motion.p
                  className="text-xl text-gray-800 leading-relaxed font-medium"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  "Thousands unite beneath one sky, moving to one heartbeat, and celebrating the divine spirit of Maa
                  Ambe through devotion, joy, and timeless Garba."
                </motion.p>

                <motion.p
                  className="text-lg text-gray-700 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  This year, Maa No Garbo brings an extra day of festivity, welcoming over 75,000+ devotees in 10 days.
                </motion.p>

                <motion.p
                  className="text-lg text-gray-700 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  A space where families reconnect with roots, children witness traditions, and generations dance
                  together.
                </motion.p>

                <motion.p
                  className="text-lg text-gray-700 leading-relaxed font-medium"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  It's not just an event; it's the revival of childhood memories, village vibes, and soulful Garba.
                </motion.p>

                <div className="flex gap-4 pt-4">
                  <Button className="bg-[#651d1c] hover:bg-red-800 text-white px-8">Inquiry</Button>
                  <Button
                    variant="outline"
                    className="border-[#651d1c] text-[#651d1c] hover:bg-[#651d1c] hover:text-white px-8 bg-transparent"
                  >
                    Gallery
                  </Button>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      onClick={handleKnowMore}
                      className="bg-gradient-to-r from-[#651d1c] to-red-800 text-white hover:from-red-800 hover:to-[#651d1c] px-8 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      Know More
                    </Button>
                  </motion.div>
                </div>
              </div>

              <motion.div className="relative" whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
                <div className="aspect-square bg-gradient-to-br from-[#651d1c] to-red-800 rounded-lg overflow-hidden shadow-2xl">
                  <img
                    src="/garba-celebration.png"
                    alt="Garba Celebration"
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>
                <motion.div
                  className="absolute -bottom-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg"
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
                >
                  <Music className="w-8 h-8 text-[#651d1c]" />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Artists Section - Always visible */}
      <section id="artists" className="py-20 bg-gradient-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-primary">Featured Artists</h2>
            <p className="text-lg text-muted-foreground">10 Days of Musical Excellence</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {artists.map((artist, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  y: -15,
                  rotateY: 5,
                }}
                className="group relative"
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-700 border-2 hover:border-primary/40 bg-gradient-to-br from-white via-orange-50/30 to-red-50/30 backdrop-blur-sm relative h-full min-h-[380px] flex flex-col">
                  <div className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 flex items-center justify-center rounded-lg">
                    <div className="w-full h-full flex items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20">
                      <div className="text-white text-center p-4">
                        <div className="text-4xl mb-2">🎵</div>
                        <div className="text-lg font-bold">{artist.name}</div>
                        <div className="text-sm opacity-80">Performance Preview</div>
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-white text-center">
                      <div className="bg-black/50 rounded-lg p-2">
                        <div className="font-bold">{artist.name}</div>
                        <div className="text-sm opacity-90">{artist.specialty}</div>
                      </div>
                    </div>
                  </div>

                  {/* Decorative background elements */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-2 right-2 w-8 h-8 bg-gradient-primary rounded-full animate-pulse"></div>
                    <div className="absolute bottom-2 left-2 w-6 h-6 bg-gradient-secondary rounded-full animate-pulse delay-1000"></div>
                  </div>

                  <div className="relative p-6 text-center flex-1 flex flex-col">
                    {/* Day badge */}
                    <motion.div
                      className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-primary text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg z-10"
                      animate={{
                        boxShadow: [
                          "0 0 0px rgba(101, 29, 28, 0.5)",
                          "0 0 25px rgba(101, 29, 28, 0.9)",
                          "0 0 0px rgba(101, 29, 28, 0.5)",
                        ],
                        scale: [1, 1.05, 1],
                      }}
                      transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
                    >
                      {artist.day}
                    </motion.div>

                    {/* Circular photo with decorative ring */}
                    <div className="relative mb-4 mt-4">
                      <motion.div
                        className="w-24 h-24 mx-auto relative"
                        whileHover={{
                          scale: 1.1,
                          rotate: [0, -5, 5, 0],
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        {/* Decorative rotating ring */}
                        <motion.div
                          className="absolute inset-0 rounded-full border-4 border-gradient-primary opacity-30"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        />
                        <motion.div
                          className="absolute -inset-2 rounded-full border-2 border-gradient-secondary opacity-20"
                          animate={{ rotate: -360 }}
                          transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        />

                        {/* Circular photo */}
                        <motion.img
                          src={artist.image}
                          alt={artist.name}
                          className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg group-hover:shadow-xl transition-all duration-500"
                          whileHover={{
                            scale: 1.05,
                            boxShadow: "0 0 30px rgba(101, 29, 28, 0.4)",
                          }}
                        />

                        {/* Glowing effect on hover */}
                        <motion.div
                          className="absolute inset-0 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                          whileHover={{ opacity: 0.2 }}
                        />
                      </motion.div>
                    </div>

                    {/* Artist name with star */}
                    <motion.div className="mb-2 flex-shrink-0" whileHover={{ scale: 1.05 }}>
                      <h3 className="text-lg font-bold text-primary flex items-center justify-center gap-2">
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        >
                          <Star className="w-4 h-4 text-yellow-500" />
                        </motion.div>
                        {artist.name}
                      </h3>
                    </motion.div>

                    {/* Date */}
                    <motion.div
                      className="text-sm text-muted-foreground mb-2 font-semibold flex-shrink-0"
                      animate={{
                        color: ["#6b7280", "#651d1c", "#6b7280"],
                      }}
                      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                    >
                      {artist.date}
                    </motion.div>

                    {/* Specialty badge */}
                    <motion.div whileHover={{ scale: 1.05 }} className="mb-3 flex-shrink-0">
                      <Badge
                        variant="secondary"
                        className="bg-gradient-secondary text-white shadow-md hover:shadow-lg transition-all duration-300 px-3 py-1"
                      >
                        {artist.specialty}
                      </Badge>
                    </motion.div>

                    {/* Description */}
                    <motion.p
                      className="text-xs text-muted-foreground leading-relaxed flex-1 flex items-center justify-center"
                      initial={{ opacity: 0.8 }}
                      whileHover={{ opacity: 1, scale: 1.02 }}
                    >
                      {artist.description}
                    </motion.p>

                    {/* Floating musical notes animation */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute text-primary/20 text-xs"
                          animate={{
                            y: [20, -10, 20],
                            x: [0, 10, -5, 0],
                            opacity: [0, 1, 0],
                            rotate: [0, 180, 360],
                          }}
                          transition={{
                            duration: 4 + i,
                            repeat: Number.POSITIVE_INFINITY,
                            delay: i * 1.5,
                          }}
                          style={{
                            left: `${20 + i * 30}%`,
                            top: `${30 + i * 20}%`,
                          }}
                        >
                          ♪
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section - Always visible */}
      <section id="gallery" className="py-20 bg-gradient-to-br from-yellow-50 to-orange-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#651d1c]">Gallery</h2>
            <p className="text-lg text-gray-600">Memories from previous celebrations</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="aspect-square bg-gradient-to-br from-[#651d1c] to-red-800 rounded-lg overflow-hidden shadow-lg"
              >
                <img
                  src={`/garba-celebration.png?key=afojk&height=300&width=300&query=garba celebration ${item}`}
                  alt={`Gallery ${item}`}
                  className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {showMoreSections && (
        <>
          {/* Unique Experience Section */}
          <section id="experience" className="py-20 bg-white">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">Unique Mandali Experience</h2>
                <motion.p
                  className="text-xl text-[#651d1c] mb-12 font-medium"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  animate={{
                    textShadow: [
                      "0 0 0px rgba(101, 29, 28, 0.5)",
                      "0 0 20px rgba(101, 29, 28, 0.8)",
                      "0 0 0px rgba(101, 29, 28, 0.5)",
                    ],
                  }}
                  style={{
                    transition: "text-shadow 2s ease-in-out infinite",
                    fontFamily: "serif",
                  }}
                >
                  જ્યારે ગરબાનો તાલ ધીરો થાય...<br></br> ત્યારે મંડળીની મોજ શરુ થાય...
                </motion.p>
              </motion.div>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: Music,
                    title: "Traditional Music Only",
                    description: "Pure Dhol & Shehnai beats for authentic experience",
                  },
                  {
                    icon: Sparkles,
                    title: "One-Step Garba",
                    description: "Perfect for youth & college students to learn easily",
                  },
                  {
                    icon: Shield,
                    title: "Eco-Friendly",
                    description: "No noise pollution, environmentally conscious celebration",
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                    whileHover={{
                      scale: 1.05,
                      rotateY: 10,
                      boxShadow: "0 20px 40px rgba(101, 29, 28, 0.15)",
                    }}
                  >
                    <Card className="text-center hover:shadow-lg transition-all duration-500 border-2 hover:border-primary/20 min-h-[280px] flex flex-col">
                      <CardHeader className="flex-1">
                        <motion.div
                          className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mb-4"
                          whileHover={{
                            rotate: 360,
                            scale: 1.1,
                          }}
                          transition={{ duration: 0.5 }}
                        >
                          <feature.icon className="w-8 h-8 text-white" />
                        </motion.div>
                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1 flex items-center">
                        <CardDescription className="text-base">{feature.description}</CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Event Highlights */}
          <section id="highlights" className="py-20 bg-gradient-to-br from-orange-50 to-yellow-50">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">Event Highlights</h2>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {[
                  { number: "1,00,000", label: "sq. ft area", icon: "🏟️" },
                  { number: "10,000+", label: "capacity", icon: "👥" },
                  { number: "7,000+", label: "daily visitors", icon: "🎉" },
                  { number: "400+", label: "seating", icon: "🪑" },
                  { number: "24/7", label: "security & CCTV", icon: "🛡️" },
                  { number: "10", label: "days celebration", icon: "📅" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    whileHover={{
                      scale: 1.1,
                      rotate: [0, -5, 5, 0],
                      boxShadow: "0 15px 30px rgba(101, 29, 28, 0.2)",
                    }}
                  >
                    <Card className="text-center hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                      <CardContent className="pt-6">
                        <motion.div
                          className="text-4xl mb-2"
                          animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 10, -10, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Number.POSITIVE_INFINITY,
                            delay: index * 0.2,
                          }}
                        >
                          {stat.icon}
                        </motion.div>
                        <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                        <div className="text-muted-foreground">{stat.label}</div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center"
              >
                <h3 className="text-2xl font-bold mb-8 text-primary">Celebrity Performances</h3>
                <div className="flex flex-wrap justify-center gap-4">
                  {["Renowned Artists", "Traditional Performers", "Cultural Icons"].map((performer, index) => (
                    <motion.div key={index} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                      <Badge variant="secondary" className="text-lg px-4 py-2">
                        {performer}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* Flea Market Section */}
          <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">Flea Market</h2>
                <p className="text-lg text-muted-foreground">
                  Discover authentic handicrafts, ethnic wear, and festive essentials
                </p>
              </motion.div>

              <div className="grid grid-cols-2 gap-8 max-w-4xl mx-auto">
                {[
                  {
                    title: "Traditional Wear",
                    emoji: "👗",
                    description: "Authentic Gujarati attire & chaniya choli",
                    bgImage: "/traditional-gujarati-wear.png",
                  },
                  {
                    title: "Handicrafts",
                    emoji: "🎨",
                    description: "Local artisan creations & pottery",
                    bgImage: "/gujarati-pottery-mirror-work.png",
                  },
                  {
                    title: "Food & Snacks",
                    emoji: "🍽️",
                    description: "Authentic Gujarati street food & sweets",
                    bgImage: "/gujarati-street-food.png",
                  },
                  {
                    title: "Accessories",
                    emoji: "💍",
                    description: "Traditional jewelry & garba accessories",
                    bgImage: "/gujarati-jewelry-accessories.png",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    whileHover={{
                      scale: 1.05,
                      rotateZ: [0, -2, 2, 0],
                      boxShadow: "0 20px 40px rgba(101, 29, 28, 0.15)",
                    }}
                  >
                    <Card className="relative overflow-hidden hover:shadow-lg transition-all duration-500 border-2 hover:border-primary/20 h-[320px] group">
                      {/* Background Image */}
                      <div className="absolute inset-0">
                        <img
                          src={item.bgImage || "/placeholder.svg"}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#651d1c]/90 via-[#651d1c]/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
                      </div>

                      {/* Content overlay */}
                      <div className="relative z-10 h-full flex flex-col justify-end p-6 text-white">
                        <motion.div
                          className="text-center"
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                          <motion.div
                            className="text-4xl mb-3 filter drop-shadow-lg"
                            animate={{
                              scale: [1, 1.1, 1],
                              rotate: [0, 5, -5, 0],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Number.POSITIVE_INFINITY,
                              delay: index * 0.5,
                            }}
                          >
                            {item.emoji}
                          </motion.div>
                          <h3 className="text-xl font-bold mb-2 text-white drop-shadow-lg">{item.title}</h3>
                          <p className="text-sm text-white/90 drop-shadow-md leading-relaxed">{item.description}</p>
                        </motion.div>

                        {/* Decorative elements */}
                        <motion.div
                          className="absolute top-4 right-4 w-8 h-8 border-2 border-white/30 rounded-full"
                          animate={{
                            rotate: 360,
                            scale: [1, 1.2, 1],
                          }}
                          transition={{
                            duration: 4,
                            repeat: Number.POSITIVE_INFINITY,
                            delay: index * 0.3,
                          }}
                        />
                        <motion.div
                          className="absolute bottom-4 left-4 w-6 h-6 bg-white/20 rounded-full"
                          animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.3, 0.7, 0.3],
                          }}
                          transition={{
                            duration: 2.5,
                            repeat: Number.POSITIVE_INFINITY,
                            delay: index * 0.4,
                          }}
                        />
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Footer - Always visible */}
      <footer id="contact" className="bg-gradient-to-br from-orange-100 to-red-100 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-2xl border-2 border-[#651d1c]/20">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.5234567890123!2d72.5234567!3d23.0234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sShree%20Radhe%20Farm%20Ahmedabad!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Shree Radhe Farm Location"
                  className="w-full h-full"
                />

                {/* Overlay with venue details */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#651d1c]/90 to-transparent p-4 text-white">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <h3 className="font-bold text-lg mb-1">📍 Venue Location</h3>
                    <p className="text-sm opacity-90">Shree Radhe Farm, Ahmedabad</p>
                    <p className="text-xs opacity-80 mt-1">SG Ring Road, Science City Area</p>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="shadow-xl border-2 border-[#651d1c]/20">
                <CardHeader>
                  <CardTitle className="text-2xl text-[#651d1c]">Inquiry Form</CardTitle>
                  <CardDescription>
                    Connect with us for bookings, sponsorship opportunities, or any queries about Maa No Garbo 2025.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-2">Name *</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#651d1c] focus:border-transparent"
                        placeholder="Your Name"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-2">Email *</label>
                      <input
                        type="email"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#651d1c] focus:border-transparent"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-2">Phone *</label>
                    <input
                      type="tel"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#651d1c] focus:border-transparent"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-2">Message</label>
                    <textarea
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#651d1c] focus:border-transparent resize-none"
                      placeholder="Your message or inquiry..."
                    />
                  </div>

                  <Button
                    className="w-full bg-[#651d1c] hover:bg-red-800 text-white py-3 text-lg font-semibold"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Submit
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <div className="mt-16 pt-8 border-t border-[#651d1c]/20">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#651d1c] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">મા</span>
                </div>
                <div>
                  <div className="font-bold text-[#651d1c]">Maa No Garbo 2025</div>
                  <div className="text-sm text-gray-600">22nd Sept - 1st Oct</div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>info@maanogarbo.com</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Instagram className="w-4 h-4" />
                  <span>@maanogarbo</span>
                </div>
              </div>
            </div>

            <div className="text-center mt-8 text-gray-600">
              <p>© 2025 Maa No Garbo. All rights reserved. | Designed with ❤️ for Gujarati Culture</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
