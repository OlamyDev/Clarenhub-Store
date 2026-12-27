import type { Order } from "@/lib/types";

export const testimonials = [
  {
    name: "Adaeze Okafor",
    location: "Lekki, Lagos",
    rating: 5,
    quote:
      "I ordered the Lekki Blazer and wide-leg trousers on a Tuesday afternoon and they were at my door in Victoria Island the same evening. The tailoring is genuinely better than what I get at some boutiques in town.",
    product: "The Lekki Structured Blazer",
    initials: "AO",
  },
  {
    name: "Zainab Bello",
    location: "Maitama, Abuja",
    rating: 5,
    quote:
      "The Adire two-piece arrived so beautifully packaged, and the fabric feels expensive. WhatsApp support answered every sizing question within minutes. This is my new go-to store.",
    product: "Adire-Inspired Two-Piece Set",
    initials: "ZB",
  },
  {
    name: "Chiamaka Nwosu",
    location: "GRA Phase 2, Port Harcourt",
    rating: 5,
    quote:
      "Finally, an online store that gets Nigerian skin right! The Vitamin C serum and body butter are lovely, and delivery to PH took just three days with tracking.",
    product: "Glow Brilliance Vitamin C Serum",
    initials: "CN",
  },
  {
    name: "Tunde Adeyemi",
    location: "Ikeja, Lagos",
    rating: 5,
    quote:
      "Bought the linen resort shirt and tailored chinos for a wedding. Paid with Paystack in seconds, and the fit was spot on. Clean, classy, no drama.",
    product: "Relaxed Linen Resort Shirt",
    initials: "TA",
  },
  {
    name: "Funke Adebayo",
    location: "Bodija, Ibadan",
    rating: 5,
    quote:
      "I love that I can either check out online or just send my cart straight to WhatsApp. Super convenient, and the Admiralty tote is gorgeous in person.",
    product: "The Admiralty Structured Tote",
    initials: "FA",
  },
  {
    name: "Ngozi Eze",
    location: "Ikoyi, Lagos",
    rating: 5,
    quote:
      "The gym set is squat-proof, soft, and still looks brand new after months of washing. Quality like this makes me happy to shop local.",
    product: "Sculpt Seamless Legging & Bra Set",
    initials: "NE",
  },
];

export const faqs = [
  {
    question: "How long does delivery take in Lagos and across Nigeria?",
    answer:
      "Orders placed before 2pm within Lagos Island (Lekki, Ikoyi, Victoria Island, Marina) are delivered the same day; other Lagos mainland areas take 1–2 business days. Nationwide delivery to Abuja, Port Harcourt, Ibadan and all other states takes 2–5 business days via trusted couriers. You'll get a WhatsApp message with tracking as soon as your package leaves our Lekki studio.",
  },
  {
    question: "How much is delivery?",
    answer:
      "Lagos Island delivery is ₦3,000, Lagos Mainland is ₦4,500 and nationwide delivery is ₦6,500. Delivery is FREE on Lagos orders over ₦100,000, and you can also pick up your order at our Lekki showroom at no cost. Your exact fee is shown before you pay.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "You can pay securely with debit/credit card or bank transfer via Paystack and Flutterwave, choose Pay on Delivery within Lagos, or confirm your order directly on WhatsApp. For bank transfer, our details are shown at checkout. (This is a live demo template — payment gateway keys are configured in one file.)",
  },
  {
    question: "Can I order directly through WhatsApp instead of the website?",
    answer:
      "Absolutely. Every product page and your shopping cart have a 'Order on WhatsApp' button that pre-fills your item, size, colour and quantity. Our team replies within 15 minutes during business hours (Mon–Sat, 9am–7pm WAT) and helps you complete payment and delivery.",
  },
  {
    question: "How do I know my size? Can I exchange if it doesn't fit?",
    answer:
      "Each product includes fit notes, and our WhatsApp team is happy to take your measurements and recommend a size before you buy. If the fit isn't right, you can request an exchange within 7 days of delivery as long as the item is unworn with tags attached. See our Shipping & Returns page for full details.",
  },
  {
    question: "Are your skincare and beauty products authentic?",
    answer:
      "Yes. All beauty, hair and fragrance products are sourced directly from verified distributors and stored properly away from heat. Batch and expiry details are available on request via WhatsApp.",
  },
  {
    question: "Do you offer wholesale or bulk ordering?",
    answer:
      "We do! For boutiques, vendors and corporate gifting, send us a message on WhatsApp or email hello@luxeavenue.ng with the products and quantities you need for a custom quote.",
  },
];

export const shippingSections = [
  {
    title: "Delivery zones & timelines",
    icon: "truck",
    body: "We dispatch from our Lekki, Lagos studio every weekday. Lagos Island orders placed before 2pm go out same-day; Lagos Mainland takes 1–2 business days; nationwide orders arrive in 2–5 business days depending on your state.",
    rows: [
      { zone: "Lagos Island (Lekki, Ikoyi, VI, Marina)", fee: "₦3,000", time: "Same day / Next day" },
      { zone: "Lagos Mainland (Ikeja, Yaba, Surulere, Ajah)", fee: "₦4,500", time: "1 – 2 business days" },
      { zone: "Nationwide (Abuja, PH, Ibadan & all states)", fee: "₦6,500", time: "2 – 5 business days" },
      { zone: "Lekki Showroom Pickup", fee: "Free", time: "Ready in 2 hours" },
    ],
  },
  {
    title: "Free delivery & dispatch",
    icon: "gift",
    body: "Enjoy complimentary Lagos delivery on orders of ₦100,000 and above. You'll receive an order confirmation by WhatsApp with your tracking link and the name of your dispatch rider or courier.",
  },
  {
    title: "Returns & exchanges",
    icon: "rotate",
    body: "Changed your mind or need a different size? Notify us on WhatsApp within 7 days of receiving your order. Items must be unworn, unwashed and in original packaging with tags. Exchanges are free for size swaps (you cover return courier if it's a change-of-mind); refunds are processed within 5–7 business days to your original payment method.",
  },
  {
    title: "Non-returnable items",
    icon: "shield",
    body: "For hygiene and safety, opened skincare, fragrances, hair products and 'Thrift Find' one-of-one pieces cannot be returned unless they arrive damaged or faulty. If anything arrives less than perfect, send us a photo on WhatsApp within 24 hours and we'll make it right immediately.",
  },
];

export const demoOrders: Order[] = [
  {
    id: "LA-26012-1042",
    createdAt: "2026-12-24T14:20:00.000Z",
    customer: {
      name: "Adaeze Okafor",
      email: "adaeze.okafor@gmail.com",
      phone: "+234 803 555 0191",
      address: "22 Bourdillon Road, Ikoyi",
      city: "Lagos Island",
      zoneId: "lagos-island",
      zoneLabel: "Lagos Island",
    },
    items: [
      {
        key: "prd-001-S-Jet Black",
        productId: "prd-001",
        slug: "lekki-structured-blazer",
        name: "The Lekki Structured Blazer",
        price: 78000,
        image: "/images/blazer-1.jpg",
        size: "S",
        color: "Jet Black",
        qty: 1,
      },
      {
        key: "prd-007-M-Ivory Cream",
        productId: "prd-007",
        slug: "high-waisted-wide-leg-trousers",
        name: "High-Waisted Wide-Leg Trousers",
        price: 44000,
        image: "/images/trouser-1.jpg",
        size: "M",
        color: "Ivory Cream",
        qty: 1,
      },
    ],
    subtotal: 122000,
    discount: 0,
    deliveryFee: 0,
    total: 122000,
    paymentMethod: "Paystack",
    paymentStatus: "Paid (Demo)",
    status: "Delivered",
  },
  {
    id: "LA-26012-1041",
    createdAt: "2026-12-24T11:05:00.000Z",
    customer: {
      name: "Zainab Bello",
      email: "zainab.bello@yahoo.com",
      phone: "+234 809 222 4480",
      address: "14 Gana Street, Maitama",
      city: "Abuja",
      zoneId: "nationwide",
      zoneLabel: "Nationwide",
    },
    items: [
      {
        key: "prd-013-M-Midnight Navy",
        productId: "prd-013",
        slug: "adire-silk-two-piece-set",
        name: "Adire-Inspired Two-Piece Set",
        price: 58000,
        image: "/images/dress-2.jpg",
        size: "M",
        color: "Midnight Navy",
        qty: 1,
      },
      {
        key: "prd-034-One Size-Champagne Gold",
        productId: "prd-034",
        slug: "gold-layered-pendant-necklace",
        name: "18K Gold-Layered Pendant Necklace",
        price: 27500,
        image: "/images/jewel-1.jpg",
        size: "One Size",
        color: "Champagne Gold",
        qty: 1,
      },
    ],
    subtotal: 85500,
    discount: 8550,
    promoCode: "LUXE10",
    deliveryFee: 6500,
    total: 83450,
    paymentMethod: "Flutterwave",
    paymentStatus: "Paid (Demo)",
    status: "Dispatched",
  },
  {
    id: "LA-26012-1040",
    createdAt: "2026-12-23T16:48:00.000Z",
    customer: {
      name: "Chiamaka Nwosu",
      email: "chiamaka.n@outlook.com",
      phone: "+234 706 118 9032",
      address: "7 forces Avenue, GRA Phase 2",
      city: "Port Harcourt",
      zoneId: "nationwide",
      zoneLabel: "Nationwide",
    },
    items: [
      {
        key: "prd-023-30ml-Champagne Gold",
        productId: "prd-023",
        slug: "glow-brilliance-vitamin-c-serum",
        name: "Glow Brilliance Vitamin C Serum",
        price: 24500,
        image: "/images/skincare-1.jpg",
        size: "30ml",
        color: "Champagne Gold",
        qty: 1,
      },
      {
        key: "prd-025-200ml-Ivory Cream",
        productId: "prd-025",
        slug: "shea-niacinamide-body-butter",
        name: "Shea & Niacinamide Body Butter",
        price: 16500,
        image: "/images/skincare-6.jpg",
        size: "200ml",
        color: "Ivory Cream",
        qty: 2,
      },
    ],
    subtotal: 57500,
    discount: 0,
    deliveryFee: 6500,
    total: 64000,
    paymentMethod: "WhatsApp Confirmation",
    paymentStatus: "WhatsApp Confirmation",
    status: "Confirmed",
  },
  {
    id: "LA-26012-1039",
    createdAt: "2026-12-23T10:12:00.000Z",
    customer: {
      name: "Tunde Adeyemi",
      email: "tunde.adeyemi@fastmail.com",
      phone: "+234 802 778 3310",
      address: "5 Allen Avenue, Ikeja",
      city: "Lagos Mainland",
      zoneId: "lagos-mainland",
      zoneLabel: "Lagos Mainland",
    },
    items: [
      {
        key: "prd-005-L-Ivory Cream",
        productId: "prd-005",
        slug: "relaxed-linen-resort-shirt",
        name: "Relaxed Linen Resort Shirt",
        price: 36500,
        image: "/images/shirt-2.jpg",
        size: "L",
        color: "Ivory Cream",
        qty: 1,
      },
      {
        key: "prd-008-34-Warm Tan",
        productId: "prd-008",
        slug: "slim-fit-tailored-chinos",
        name: "Slim-Fit Tailored Chinos",
        price: 39500,
        image: "/images/trouser-3.jpg",
        size: "34",
        color: "Warm Tan",
        qty: 1,
      },
    ],
    subtotal: 76000,
    discount: 0,
    deliveryFee: 4500,
    total: 80500,
    paymentMethod: "Pay on Delivery",
    paymentStatus: "Pay on Delivery",
    status: "Pending",
  },
  {
    id: "LA-26012-1038",
    createdAt: "2026-12-22T13:30:00.000Z",
    customer: {
      name: "Funke Adebayo",
      email: "funkeadebayo@gmail.com",
      phone: "+234 805 440 1277",
      address: "12 Awolowo Road, Bodija",
      city: "Ibadan",
      zoneId: "nationwide",
      zoneLabel: "Nationwide",
    },
    items: [
      {
        key: "prd-030-One Size-Cognac Brown",
        productId: "prd-030",
        slug: "admiralty-structured-tote",
        name: "The Admiralty Structured Tote",
        price: 85000,
        image: "/images/bag-2.jpg",
        size: "One Size",
        color: "Cognac Brown",
        qty: 1,
      },
    ],
    subtotal: 85000,
    discount: 0,
    deliveryFee: 6500,
    total: 91500,
    paymentMethod: "Paystack",
    paymentStatus: "Paid (Demo)",
    status: "Delivered",
  },
];
