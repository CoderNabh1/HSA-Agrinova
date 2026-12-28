export const COMPANY = {
  brand: 'HSA Agrinova',
  legalName: 'HSA Agrinova Exim LLP',
  email: 'hsaagrinova@gmail.com',
  buyerWhatsApp: '+916399662268',
  buyerWhatsAppDisplay: '+91 63996 62268',
  supplierWhatsApp: '+916399662276',
  supplierWhatsAppDisplay: '+91 63996 62276',
  address: 'Sikandra, Agra, Uttar Pradesh, India — 282007',
  hours: 'Monday–Saturday, 9 AM–6 PM',
  facebook: 'https://www.facebook.com/hsaagrinova',
  instagram: 'https://www.instagram.com/hsaagrinovaexim',
  website: 'https://hsaagriexports.com',
} as const;

export const STATS = [
  { value: 25, suffix: '+', label: 'Countries Served' },
  { value: 500, suffix: '+', label: 'Tons Monthly Capacity' },
  { value: 10, suffix: '+', label: 'Years of Experience' },
  { value: null, label: '10–15 Working Days Dispatch' },
] as const;

export const CERTIFICATIONS = ['ISO', 'FSSAI', 'APEDA', 'GMP'] as const;

export interface Product {
  name: string;
  image: string;
  alt: string;
  note: string;
}

export const BASMATI_HERO = {
  image:
    'https://images.pexels.com/photos/18328392/pexels-photo-18328392.jpeg?auto=compress&cs=tinysrgb&w=1200',
  fieldImage:
    'https://images.pexels.com/photos/18503089/pexels-photo-18503089.jpeg?auto=compress&cs=tinysrgb&w=1600',
  alt: 'Macro photograph of premium Basmati rice grains showing their slender, elongated shape',
};

export const GRAINS: Product[] = [
  {
    name: 'Basmati Rice',
    image:
      'https://images.pexels.com/photos/36346840/pexels-photo-36346840.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Detailed view of uncooked white Basmati rice grains showcasing texture and pattern',
    note: 'Aged, aromatic long-grain Basmati in 1121, 1509, 1718 and traditional varieties.',
  },
];

export const SPICES: Product[] = [
  {
    name: 'Turmeric',
    image:
      'https://images.pexels.com/photos/6220710/pexels-photo-6220710.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Vibrant turmeric powder and root on a dark wooden surface',
    note: 'High-curcumin whole fingers and ground powder.',
  },
  {
    name: 'Dry Ginger',
    image:
      'https://images.pexels.com/photos/161556/ginger-plant-asia-rhizome-161556.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Close-up of dried ginger root with sliced pieces and ground ginger powder',
    note: 'Whole dried rhizomes and ground ginger.',
  },
  {
    name: 'Nutmeg',
    image:
      'https://images.pexels.com/photos/35339664/pexels-photo-35339664.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Close-up image of whole nutmeg seeds with textured shells',
    note: 'Whole nutmeg, graded and hand-selected.',
  },
  {
    name: 'Black Pepper',
    image:
      'https://images.pexels.com/photos/10487732/pexels-photo-10487732.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Macro shot of black peppercorns in a wooden spoon resting on a bowl',
    note: 'Bold berries, 500 g/l to 550 g/l grades.',
  },
  {
    name: 'Cumin',
    image:
      'https://images.pexels.com/photos/35809378/pexels-photo-35809378.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Close-up of cumin seeds on a metal spoon',
    note: 'Machine-cleaned whole seeds and powder.',
  },
  {
    name: 'Red Chilli',
    image:
      'https://images.pexels.com/photos/7094360/pexels-photo-7094360.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Close-up of an abundance of sun-dried red chilli peppers with vivid colour',
    note: 'Sun-dried whole chillies and ground powder.',
  },
  {
    name: 'Green Cardamom',
    image:
      'https://images.pexels.com/photos/8217944/pexels-photo-8217944.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Detailed close-up of fresh organic green cardamom pods on a textured surface',
    note: 'Premium 7 mm and 8 mm bold pods.',
  },
  {
    name: 'Onion Powder',
    image:
      'https://images.pexels.com/photos/40756960/pexels-photo-40756960.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Flat lay display of ground spice powders and nuts in stone bowls with serving spoons',
    note: 'Fine-milled dehydrated onion powder.',
  },
  {
    name: 'Cassia Stick',
    image:
      'https://images.pexels.com/photos/15486150/pexels-photo-15486150.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Close-up of cassia cinnamon sticks bundled together showing their rolled bark',
    note: 'Grade-selected cassia bark sticks.',
  },
  {
    name: 'Fenugreek',
    image:
      'https://images.pexels.com/photos/674483/pexels-photo-674483.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Flat lay of aromatic seed spices in bowls on a textured mat',
    note: 'Machine-cleaned whole fenugreek seeds.',
  },
  {
    name: 'Coriander',
    image:
      'https://images.pexels.com/photos/10487771/pexels-photo-10487771.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Detailed view of coriander seeds in a wooden spoon showing their round shape',
    note: 'Whole seeds and split coriander.',
  },
  {
    name: 'Clove',
    image:
      'https://images.pexels.com/photos/11000777/pexels-photo-11000777.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Detailed close-up of dried clove spices showing texture and deep brown colour',
    note: 'Hand-picked whole cloves, high oil content.',
  },
];

export const NUTS: Product[] = [
  {
    name: 'Fox Nuts (Makhana)',
    image:
      'https://images.pexels.com/photos/7051132/pexels-photo-7051132.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Rustic bowl filled with puffed fox nuts, also known as makhana, on a dark background',
    note: 'Graded popped lotus seeds, sizes 4S–7S.',
  },
  {
    name: 'Almonds',
    image:
      'https://images.pexels.com/photos/35339669/pexels-photo-35339669.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Detailed close-up view of raw almonds showing natural texture and colour',
    note: 'California and Iranian origins, multiple grades.',
  },
  {
    name: 'Walnuts',
    image:
      'https://images.pexels.com/photos/16089996/pexels-photo-16089996.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Close-up of whole organic walnuts in a rustic wooden bowl on a wooden table',
    note: 'In-shell and kernel halves, light amber.',
  },
  {
    name: 'Cashew Nuts',
    image:
      'https://images.pexels.com/photos/5202113/pexels-photo-5202113.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Assortment of whole cashew nuts presented on a decorative ceramic plate',
    note: 'W180, W240, W320 export grades.',
  },
  {
    name: 'Pistachios',
    image:
      'https://images.pexels.com/photos/27644256/pexels-photo-27644256.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Detailed close-up image of raw pistachio nuts showing their texture',
    note: 'Roasted, salted and raw grades.',
  },
];

export const EXPORT_STEPS = [
  {
    number: '01',
    title: 'Inquiry',
    description:
      "Understand the buyer's requirements and product specifications.",
  },
  {
    number: '02',
    title: 'Quotation',
    description:
      'Provide pricing, quantities, and commercial details.',
  },
  {
    number: '03',
    title: 'Quality Check',
    description:
      'Verify product quality and specifications.',
  },
  {
    number: '04',
    title: 'Documentation',
    description:
      'Prepare the required export documentation.',
  },
  {
    number: '05',
    title: 'Shipment',
    description:
      'Coordinate packaging, container loading, and dispatch.',
  },
  {
    number: '06',
    title: 'After-Sales Support',
    description:
      'Maintain buyer communication and support.',
  },
] as const;

export const PACKAGING_OPTIONS = [
  '25 kg PP bags',
  '50 kg PP bags',
  'Jute bags',
  'Custom private labeling',
  'Moisture-sealed packaging',
  '20ft and 40ft container loading',
] as const;

export const EXPORT_DOCUMENTS = [
  'Commercial Invoice',
  'Packing List',
  'Certificate of Origin',
  'Quality Certificate',
] as const;

export const MARKETS = [
  { name: 'UAE', x: 63.5, y: 48 },
  { name: 'United Kingdom', x: 45.5, y: 30 },
  { name: 'Saudi Arabia', x: 59, y: 47 },
  { name: 'USA', x: 20, y: 38 },
  { name: 'Singapore', x: 76, y: 62 },
  { name: 'Oman', x: 61.5, y: 48.5 },
  { name: 'Qatar', x: 61, y: 47.5 },
] as const;

// India as origin point
export const ORIGIN = { x: 69.5, y: 47 };

export const TRADE_FAIRS = [
  {
    title: 'Gulf Food & Hospitality Show',
    city: 'Dubai',
    year: 'Upcoming',
    caption: 'Connecting with Gulf-region importers and distributors.',
    image:
      'https://images.pexels.com/photos/35138560/pexels-photo-35138560.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Trade show exhibition hall with visitors networking between booths',
  },
  {
    title: 'International Food Expo',
    city: 'London',
    year: 'Upcoming',
    caption: 'Meeting European buyers of premium Indian produce.',
    image:
      'https://images.pexels.com/photos/36297487/pexels-photo-36297487.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Indoor view of a busy conference hall during an international trade summit',
  },
  {
    title: 'Global Spices Summit',
    city: 'Singapore',
    year: 'Upcoming',
    caption: 'Engaging Asia-Pacific spice import communities.',
    image:
      'https://images.pexels.com/photos/19425033/pexels-photo-19425033.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Visitors arriving at a modern exhibition centre via outdoor escalator',
  },
  {
    title: 'Agri Export Trade Fair',
    city: 'New Delhi',
    year: 'Upcoming',
    caption: 'Showcasing Indian agricultural exports on home ground.',
    image:
      'https://images.pexels.com/photos/22804190/pexels-photo-22804190.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Modern entrance of an international exhibition venue',
  },
] as const;

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    market: 'United Arab Emirates',
    quote:
      '[ Placeholder — verified review text to be supplied. This review will highlight product quality and packaging from a UAE buyer. ]',
  },
  {
    market: 'United Kingdom',
    quote:
      '[ Placeholder — verified review text to be supplied. This review will highlight documentation and communication from a UK buyer. ]',
  },
  {
    market: 'Saudi Arabia',
    quote:
      '[ Placeholder — verified review text to be supplied. This review will highlight competitive pricing from a Saudi buyer. ]',
  },
  {
    market: 'Singapore',
    quote:
      '[ Placeholder — verified review text to be supplied. This review will highlight timely delivery from a Singapore buyer. ]',
  },
  {
    market: 'Qatar',
    quote:
      '[ Placeholder — verified review text to be supplied. This review will highlight consistent quality from a Qatar buyer. ]',
  },
  {
    market: 'United States',
    quote:
      '[ Placeholder — verified review text to be supplied. This review will highlight export reliability from a US buyer. ]',
  },
] as const;

export const SECTION_IMAGES = {
  heroLandscape:
    'https://images.pexels.com/photos/20407437/pexels-photo-20407437.jpeg?auto=compress&cs=tinysrgb&w=1920',
  heroLandscapeAlt:
    'Indian farmers working in a golden rice field using traditional methods',
  heroTexture:
    'https://images.pexels.com/photos/36008677/pexels-photo-36008677.jpeg?auto=compress&cs=tinysrgb&w=800',
  heroTextureAlt: 'Close-up of uncooked white rice grains showing texture',
  aboutLattice:
    'https://images.pexels.com/photos/36795123/pexels-photo-36795123.jpeg?auto=compress&cs=tinysrgb&w=1200',
  aboutLatticeAlt:
    'Detailed view of the ornate lattice windows of a historic Indian palace in warm sandstone',
  aboutField:
    'https://images.pexels.com/photos/5563367/pexels-photo-5563367.jpeg?auto=compress&cs=tinysrgb&w=1200',
  aboutFieldAlt:
    'An Indian farmer meticulously harvesting rice grains in a paddy field',
  spicesBanner:
    'https://images.pexels.com/photos/3537741/pexels-photo-3537741.jpeg?auto=compress&cs=tinysrgb&w=1600',
  spicesBannerAlt:
    'Close-up of vibrant coloured spice powders in bowls at an Indian market',
  nutsBanner:
    'https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg?auto=compress&cs=tinysrgb&w=1600',
  nutsBannerAlt:
    'Close-up of various premium nuts on a wooden table showing natural textures',
  packaging:
    'https://images.pexels.com/photos/13830911/pexels-photo-13830911.jpeg?auto=compress&cs=tinysrgb&w=1200',
  packagingAlt:
    'Rows of filled jute sacks stacked in a warehouse ready for export',
  port:
    'https://images.pexels.com/photos/262353/pexels-photo-262353.jpeg?auto=compress&cs=tinysrgb&w=1600',
  portAlt:
    'A cargo ship loaded with shipping containers on the ocean at sunset',
  warehouse:
    'https://images.pexels.com/photos/10834810/pexels-photo-10834810.jpeg?auto=compress&cs=tinysrgb&w=1200',
  warehouseAlt:
    'High stacks of export goods organized in a warehouse with a metal ceiling',
  partnership:
    'https://images.pexels.com/photos/6930306/pexels-photo-6930306.jpeg?auto=compress&cs=tinysrgb&w=1200',
  partnershipAlt:
    'Two business professionals shaking hands, symbolizing a trade partnership',
  plantation:
    'https://images.pexels.com/photos/3930019/pexels-photo-3930019.jpeg?auto=compress&cs=tinysrgb&w=1200',
  plantationAlt:
    'Close-up of organic black pepper being harvested on an Indian spice farm',
  globe:
    'https://images.pexels.com/photos/7020394/pexels-photo-7020394.jpeg?auto=compress&cs=tinysrgb&w=1200',
  globeAlt:
    'A vintage globe on a wooden stand symbolizing global trade connections',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Export Process', href: '#process' },
  { label: 'Trade Fairs', href: '#trade-fairs' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
] as const;
