
export interface Product {
  id: number;
  name: string;
  slug: string;
  price: string;
  description: string;
  details: string[];
  image: string;
  dataAiHint: string;
  gallery: { url: string; hint: string }[];
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  author: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  dataAiHint: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Serenity Gel Pillow",
    slug: "serenity-gel-pillow",
    price: "₹5,999",
    description: "Cooling gel technology for a comfortable night's sleep.",
    details: [
        "Advanced cooling gel layer.",
        "Memory foam core for support.",
        "Hypoallergenic and dust mite resistant.",
        "Breathable, removable cover."
    ],
    image: "https://images.unsplash.com/photo-1629949009765-40fc74c9ec21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxQaWxsb3d8ZW58MHx8fHwxNzU0NjUyOTcyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    dataAiHint: "pillow bed",
    gallery: [
      { url: "https://placehold.co/600x400.png", hint: "pillow closeup" },
      { url: "https://placehold.co/600x400.png", hint: "pillow on bed" },
      { url: "https://placehold.co/600x400.png", hint: "pillow material" },
    ]
  },
  {
    id: 2,
    name: "Ortho-Support Mattress",
    slug: "ortho-support-mattress",
    price: "₹45,999",
    description: "Engineered for optimal spinal alignment and pressure relief.",
    details: [
        "Five-zone orthopedic support.",
        "High-density memory foam.",
        "Zero partner disturbance.",
        "10-year warranty."
    ],
    image: "https://images.unsplash.com/photo-1583535045024-e2479a694777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxNYXR0cmVzc3xlbnwwfHx8fDE3NTQ2NTA1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    dataAiHint: "mattress bedroom",
    gallery: [
      { url: "https://placehold.co/600x400.png", hint: "mattress layers" },
      { url: "https://placehold.co/600x400.png", hint: "mattress closeup" },
      { url: "https://placehold.co/600x400.png", hint: "person sleeping" },
    ]
  },
  {
    id: 3,
    name: "Luxury Bamboo Sheets",
    slug: "luxury-bamboo-sheets",
    price: "₹7,499",
    description: "Silky soft, breathable, and sustainable bamboo sheets.",
    details: [
        "100% organic bamboo viscose.",
        "Thermoregulating fabric.",
        "Naturally hypoallergenic.",
        "Includes flat sheet, fitted sheet, and two pillowcases."
    ],
    image: "https://images.unsplash.com/photo-1653479865082-d76a2a906b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNnx8QmFtYm9vJTIwU2hlZXRzJTIwZm9yJTIwYmVkfGVufDB8fHx8MTc1NDc0NzY1MXww&ixlib=rb-4.1.0&q=80&w=1080",
    dataAiHint: "bed sheets",
    gallery: [
      { url: "https://placehold.co/600x400.png", hint: "sheets folded" },
      { url: "https://placehold.co/600x400.png", hint: "sheets fabric" },
      { url: "https://placehold.co/600x400.png", hint: "bed closeup" },
    ]
  },
  {
    id: 4,
    name: "Smart Weighted Blanket",
    slug: "smart-weighted-blanket",
    price: "₹12,499",
    description: "Applies gentle, even pressure to encourage relaxation.",
    details: [
        "Deep Touch Pressure stimulation.",
        "Premium glass bead filling.",
        "Ultra-soft micro-plush cover.",
        "Available in multiple weights."
    ],
    image: "https://images.unsplash.com/photo-1641644785726-26ec66bfce73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMnx8QmxhbmtldHxlbnwwfHx8fDE3NTQ3NDc3MzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    dataAiHint: "blanket bed",
    gallery: [
      { url: "https://placehold.co/600x400.png", hint: "person using blanket" },
      { url: "https://placehold.co/600x400.png", hint: "blanket texture" },
      { url: "https://placehold.co/600x400.png", hint: "blanket on sofa" },
    ]
  },
  {
    id: 5,
    name: "Aromatherapy Diffuser",
    slug: "aromatherapy-diffuser",
    price: "₹4,299",
    description: "Create a calming atmosphere with essential oils.",
    details: [
        "Ultrasonic diffusion technology.",
        "7-color ambient light settings.",
        "Auto shut-off for safety.",
        "Whisper-quiet operation."
    ],
    image: "https://images.unsplash.com/photo-1643717715190-98dd7d8a44d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxN3x8QXJvbWF0aGVyYXB5JTIwRGlmZnVzZXJ8ZW58MHx8fHwxNzU0NzQ3NzY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    dataAiHint: "diffuser living room",
    gallery: [
      { url: "https://placehold.co/600x400.png", hint: "diffuser mist" },
      { url: "https://placehold.co/600x400.png", hint: "diffuser with oils" },
      { url: "https://placehold.co/600x400.png", hint: "diffuser in dark" },
    ]
  },
  {
    id: 6,
    name: "Blackout Curtains",
    slug: "blackout-curtains",
    price: "₹6,199",
    description: "Block out light for an undisturbed, deep sleep.",
    details: [
        "Triple-weave fabric construction.",
        "Blocks 99% of sunlight and UV rays.",
        "Thermal insulated for energy savings.",
        "Noise reducing properties."
    ],
    image: "https://images.unsplash.com/photo-1519035350952-38d18a3848cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxDdXJ0YWluc3xlbnwwfHx8fDE3NTQ3NDc3ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    dataAiHint: "curtains window",
    gallery: [
      { url: "https://placehold.co/600x400.png", hint: "dark room" },
      { url: "https://placehold.co/600x400.png", hint: "curtain fabric" },
      { url: "https://placehold.co/600x400.png", hint: "window curtains" },
    ]
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "The Science of Sleep: Why It's So Important",
    slug: "science-of-sleep",
    author: "Dr. Ananya Sharma",
    date: "July 15, 2024",
    excerpt: "Explore the different stages of sleep, their functions, and why getting enough quality rest is crucial for your physical and mental health.",
    content: "Diving deep into the realms of sleep, we uncover the intricate dance of REM and non-REM cycles. Each stage plays a vital role, from memory consolidation to physical repair. This article breaks down complex neuroscience into understandable insights, helping you appreciate every moment of your slumber. We'll also touch upon how modern lifestyles disrupt these natural rhythms and what you can do to reclaim your nights.",
    image: "https://images.unsplash.com/photo-1520206183501-b80df61043c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxUaGUlMjBTY2llbmNlJTIwb2YlMjBTbGVlcCUzQSUyMFdoeSUyMEl0JTI3cyUyMFNvJTIwSW1wb3J0YW50fGVufDB8fHx8MTc1NDgyOTIzMXww&ixlib=rb-4.1.0&q=80&w=1080",
    dataAiHint: "science sleep"
  },
  {
    id: 2,
    title: "Creating the Perfect Sleep Sanctuary",
    slug: "perfect-sleep-sanctuary",
    author: "Rohan Verma",
    date: "July 10, 2024",
    excerpt: "Transform your bedroom into the ultimate retreat for rest. Learn about the roles of light, temperature, and sound in sleep hygiene.",
    content: "Your bedroom should be a haven of peace, signaling to your body that it's time to wind down. This guide offers practical tips for optimizing your sleep environment. From choosing the right color palette to investing in blackout curtains and managing electronics, we cover all the bases. A few simple changes can make a world of difference to your sleep quality.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxtYXR0cmVzc3xlbnwwfHx8fDE3NTQ2NTEwMDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    dataAiHint: "cozy bedroom"
  },
  {
    id: 3,
    title: "A Guide to Choosing the Right Pillow for You",
    slug: "choosing-right-pillow",
    author: "Priya Desai",
    date: "July 5, 2024",
    excerpt: "Are you a side, back, or stomach sleeper? Your sleeping position matters when it comes to pillow selection. Find your perfect match.",
    content: "The unsung hero of a good night's sleep is often the pillow. The right one provides crucial support to your neck and spine, preventing pain and stiffness. This comprehensive guide explains the pros and cons of different materials like memory foam, latex, and down. We'll help you assess your needs based on your sleeping style to ensure you're getting the support you deserve.",
    image: "https://images.unsplash.com/photo-1602151838969-982c7a8767e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwaWxsb3dzJTIwb24lMjBiZWR8ZW58MHx8fHwxNzU0NzQ4Mjc3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    dataAiHint: "pillows bed"
  },
  {
    id: 4,
    title: "The Connection Between Diet and Sleep",
    slug: "diet-and-sleep",
    author: "Dr. Ananya Sharma",
    date: "June 28, 2024",
    excerpt: "What you eat and when you eat can significantly impact your sleep. Discover the best and worst foods for a restful night.",
    content: "Nutrition and sleep have a bidirectional relationship. Certain foods contain sleep-promoting substances like melatonin and tryptophan, while others, like caffeine and sugar, can be disruptive. This article explores the science behind how your diet affects your sleep architecture. We provide lists of sleep-friendly foods and suggest meal timing strategies to help you sleep soundly.",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwZm9vZHxlbnwwfHx8fDE3NTQ3NDgyOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    dataAiHint: "healthy food"
  },
];
