import logoColorSvg from '../assets/soraya-logo-color.svg';
import baliMapSvg from '../assets/bali-uluwatu-map.svg';
import {
  AmenityCategory,
  AmenityHighlight,
  ColorSwatch,
  FaqItem,
  FeatureCard,
  GalleryPhoto,
  GuestReview,
  NavItem,
} from '../types';

export const ASSETS = {
  logoColor: logoColorSvg,
  eyebrowIcon: 'https://cdn.prod.website-files.com/690ae058d5414f08ccecad34/690aebc18d52d582ddf8cc0c_2899fb79de0a3fdcf8f880430ffce9aa_Solara%20Favicon.png',
  heroImage: 'https://assets.lummi.ai/assets/QmZ6oPX8bznzZ44VishMB5HLkL44MD8m7xwVsekLx5b35Y?auto=format&w=1600',
  heroImageSrcSet:
    'https://assets.lummi.ai/assets/QmZ6oPX8bznzZ44VishMB5HLkL44MD8m7xwVsekLx5b35Y?auto=format&w=500 500w, https://assets.lummi.ai/assets/QmZ6oPX8bznzZ44VishMB5HLkL44MD8m7xwVsekLx5b35Y?auto=format&w=800 800w, https://assets.lummi.ai/assets/QmZ6oPX8bznzZ44VishMB5HLkL44MD8m7xwVsekLx5b35Y?auto=format&w=1080 1080w, https://assets.lummi.ai/assets/QmZ6oPX8bznzZ44VishMB5HLkL44MD8m7xwVsekLx5b35Y?auto=format&w=1600 1600w, https://assets.lummi.ai/assets/QmZ6oPX8bznzZ44VishMB5HLkL44MD8m7xwVsekLx5b35Y?auto=format&w=1920 1920w',
  aboutImage: 'https://assets.lummi.ai/assets/QmUSjzYa1CDEwvSJNzFc4fvb4Xubo43MGmhUcFxk4Dev9Q?auto=format,compress&w=2560&q=90',
  elenaAvatar: 'https://assets.lummi.ai/assets/Qmekoq9GDSdqW4onRkf5ieNJmBb41FTzo4VJc1HdANB96i?auto=format&w=300',
  ctaImage: 'https://assets.lummi.ai/assets/QmV3HqxiZyw3VZDtdm1LoHdi87WswwtUgjf2gUC3gnQMZx?auto=format&w=1800',
  mapImage: baliMapSvg,
  notFoundImage: 'https://assets.lummi.ai/assets/QmYEPdkJiK9VwM3Ui1SRX62TJPTftXmoZxWYZ8gnwgiuhu?auto=format&w=1400',
  passwordImage: 'https://assets.lummi.ai/assets/QmYHkKUVEwPsMoRuvhvLmtSAsC4VNKbq6o7JJXhqefC1yS?auto=format&w=1400',
  legalImage: 'https://assets.lummi.ai/assets/QmaNeXp225ULmCkGVHrwSPQuRjY9d3moLX2GwJJ9BY3tJk?auto=format&w=1400',
  placeholderSquare: 'https://cdn.prod.website-files.com/690ae058d5414f08ccecad34/690ae058d5414f08ccecad45_image-1x1.svg',
  checkIconImage: 'https://cdn.prod.website-files.com/690ae058d5414f08ccecad34/690ae058d5414f08ccecad51_icon-check.avif',
  instrReplaceLogoSvg: 'https://cdn.prod.website-files.com/690ae058d5414f08ccecad34/690ae058d5414f08ccecad85_Replace%20Logo%20SVG%203.avif',
  instrReplaceLogoImg: 'https://cdn.prod.website-files.com/690ae058d5414f08ccecad34/690ae058d5414f08ccecad7d_Replace%20Logo%20Image%202.avif',
  instrReplaceFont: 'https://cdn.prod.website-files.com/690ae058d5414f08ccecad34/690ae058d5414f08ccecad89_Replace%20Font%202.avif',
  instrReplaceColor2: 'https://cdn.prod.website-files.com/690ae058d5414f08ccecad34/690ae058d5414f08ccecad9b_Replace%20Color%202.avif',
  instrReplaceColor5: 'https://cdn.prod.website-files.com/690ae058d5414f08ccecad34/690ae058d5414f08ccecad9e_Replace%20Color%205.avif',
  instrCustomizeIcon: 'https://cdn.prod.website-files.com/690ae058d5414f08ccecad34/690ae058d5414f08ccecad87_Customize%20Icon%203.avif',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Features', href: '/#features', image: 'https://assets.lummi.ai/assets/QmSkuPVxbGbBuae4JPJk7txzjBt5UEUdpBTstYTZJhDFRq?auto=format&w=600', alt: 'Serene outdoor pool scene with stone steps and a large tree against a modern white wall.' },
  { label: 'About', href: '/#about', image: 'https://assets.lummi.ai/assets/QmNLvnJHaFv1vg43FzSLdhHT6Rscq3Y3MWnUzR9n67ue4C?auto=format&w=600', alt: 'Bright minimalist living room with a white sofa, jute rug, and wooden coffee table in soft natural light.' },
  { label: 'Amenities', href: '/#amenities', image: 'https://assets.lummi.ai/assets/QmUgSWYtr63pDRbT3acDexDLd98TaEfhk9hMucgQZfwYfF?auto=format&w=600', alt: 'Modern kitchen with a white quartz island, wood accents, pendant lights, and tropical greenery visible through windows.' },
  { label: 'Gallery', href: '/#gallery', image: 'https://assets.lummi.ai/assets/QmeCc4LXTGwAnAKFEkrhpBGAq3Amog4vCyFM947Bh35v2s?auto=format&w=600', alt: 'Minimalist lounge chair by a sunlit window paired with a lush potted plant.' },
  { label: 'Reviews', href: '/#reviews', image: 'https://assets.lummi.ai/assets/QmRj3v9TBwd1td6H7tzQCsAD7pvudRMKejYUktBGgkLKHk?auto=format&w=600', alt: 'Minimalist desk setup with white flowers, eyeglasses, and a laptop bathed in soft natural light.' },
  { label: 'FAQs', href: '/#faqs', image: 'https://assets.lummi.ai/assets/QmVfwBo4XNecGmdwehdUuWAxmbG5pxPmnoSrXDVNMZgCBa?auto=format&w=600', alt: 'Minimalist dining setup with light wood furniture, white ceramics, and dried branches in soft natural light.' },
];

export const FEATURE_CARDS: FeatureCard[] = [
  { id: 'feat-1', image: 'https://assets.lummi.ai/assets/QmPaYqDU7MPmk7ov7AW9SQ5dXBZLFxEP4uMkMVj9wFr1LT?auto=format&w=1200', alt: 'Modern villa with infinity pool, beige stone patio, wooden lounge chairs, and tropical forest backdrop.', caption: 'Unwind by a sunlit infinity pool framed by tropical palms' },
  { id: 'feat-2', image: 'https://assets.lummi.ai/assets/Qmc4UvuV2fKbSPHSZjzXNBxap2XfTdSLQmk6M9WM6ciy59?auto=format&w=1200', alt: 'Minimalist bedroom with wooden bed, beige bedding, green plants, large windows, and sheer curtains.', caption: 'Airy ensuite bedrooms bathed in morning light' },
  { id: 'feat-3', image: 'https://assets.lummi.ai/assets/QmdK6m9pdXF96B4kqFDDZa5HzwE2jD14aYQEy5eYRVh4QZ?auto=format&w=1200', alt: 'Modern living room with white sofa, wooden coffee table, wall-mounted TV, natural light, and greenery.', caption: 'Seamless smart lighting and curated entertainment' },
  { id: 'feat-4', image: 'https://assets.lummi.ai/assets/QmSXwdXBVMAeQNwatuFMRNRvY6LfyoUGFZqmUZaGPxW3io?auto=format&w=1200', alt: 'Modern patio with rattan chairs and glass doors surrounded by lush forest and warm lighting.', caption: 'Open-air terraces surrounded by gentle island stillness' },
];

export const AMENITY_HIGHLIGHTS: AmenityHighlight[] = [
  { id: 'am-1', image: 'https://assets.lummi.ai/assets/QmYzfdVa4bYyoPPVbR9caEJ1ZbvEyA6BJsSy898gA9Qhff?auto=format&w=1200', alt: 'Tranquil bedroom with freestanding tub and open doors to a scenic garden view bathed in warm natural light.', title: '4 private ensuite bedrooms and 5 tranquil bathrooms' },
  { id: 'am-2', image: 'https://assets.lummi.ai/assets/QmWEivNVEsBjBk9vQajremrpLpTTL4ezDcmPSD3Roaefh7?auto=format&w=1200', alt: 'Sunlit dining room with large windows, wooden table, and chairs overlooking lush greenery.', title: 'Breezy open-plan living and dining pavilion' },
  { id: 'am-3', image: 'https://assets.lummi.ai/assets/QmWQoEXMoBqGvS2U3QzfgDeeEFUz9nLPiAowk68vwd54jX?auto=format&w=1200', alt: 'Minimalist kitchen with light wood cabinets, gray countertop, open shelving, and garden view.', title: 'Fully outfitted chef’s kitchen and island' },
  { id: 'am-4', image: 'https://assets.lummi.ai/assets/QmRy2LFuARaUPNjRSoeeV34eFsVRAwWdJ88kygZj8o5eYi?auto=format&w=1200', alt: 'Luxurious patio with rattan lounge chairs, tropical plants, and sleek wooden deck.', title: 'Shaded ocean-breeze deck and garden lounges' },
  { id: 'am-5', image: 'https://assets.lummi.ai/assets/QmZTiLAMEYvkDYpYMvE7wRPX7Yhj2r2GKuC1bX5nQCSQ1g?auto=format&w=1200', alt: 'Minimalist living room with white modular sofas, glass accents, and soft lighting.', title: 'Climate control and natural cross-breeze throughout' },
  { id: 'am-6', image: 'https://assets.lummi.ai/assets/QmSz4gg6CtdCcdkLZ2v4oTp4voXoKnBUJQp2f4swsCHVeX?auto=format&w=1200', alt: 'Modern concrete and wood home with lush tropical landscaping, large glass windows, and a serene driveway.', title: 'Private gated driveway with parking for 3 cars' },
];

export const AMENITY_CATEGORIES: AmenityCategory[] = [
  { id: 'bedrooms', title: 'Bedrooms', icon: 'bedrooms', leftItems: ['King-size beds with breathable organic linens', 'Ensuite stone bathrooms with rain showers', 'Custom teak wardrobes and dressing space'], rightItems: ['Private garden terraces (selected suites)', 'Blackout drapery for restful sleep', 'Reading chair and writing desk in master suite'] },
  { id: 'bathrooms', title: 'Bathrooms', icon: 'bathrooms', leftItems: ['Deep soaking tub and rain shower (master bath)', 'Double stone vanity sinks (selected suites)'], rightItems: ['Botanical bath amenities and plush towels', 'Hair dryer and full-length mirror'] },
  { id: 'smart-home', title: 'Smart Home', icon: 'smartHome', leftItems: ['Dimmable ambient lighting and climate control', 'High-speed fiber Wi-Fi throughout villa', '65” Smart TV with Netflix, Disney+, and YouTube'], rightItems: ['Multi-room Bluetooth audio system', 'Smart keypad entry and perimeter security'] },
  { id: 'entertainment', title: 'Entertainment', icon: 'entertainment', leftItems: ['Indoor lounge with games and vinyl corner', 'Curated books and board games', 'Shaded daybed pavilion', 'Sunrise yoga mats and blocks'], rightItems: ['Outdoor BBQ grill and pergola dining', 'Infinity pool overlooking tropical greenery', 'Teak sun loungers and pool parasols', 'Optional outdoor cinema setup (on request)'] },
  { id: 'kitchen-dining', title: 'Kitchen & Dining', icon: 'kitchenDining', leftItems: ['Full kitchen with oven, induction cooktop, and fridge', 'Espresso machine and herbal tea bar', 'Blender, toaster, and filtered water'], rightItems: ['Artisan stoneware and glassware set', 'Indoor dining for 8–10 guests', 'Alfresco poolside dining terrace'] },
  { id: 'housekeeping', title: 'Housekeeping', icon: 'housekeeping', leftItems: ['Daily housekeeping service included', 'Fresh linen and pool towel service', 'Laundry room with washer and dryer'], rightItems: ['Garment steamer and iron available', 'Dedicated island concierge via WhatsApp'] },
  { id: 'location-access', title: 'Location & Access', icon: 'locationAccess', leftItems: ['10 minutes from Uluwatu cliffs and beaches', 'Private gated villa compound'], rightItems: ['Private gated driveway for up to 3 vehicles', 'Lush tropical surroundings ideal for quiet retreats'] },
  { id: 'add-on-services', title: 'Add-On Services', icon: 'addOnServices', leftItems: ['Private Balinese chef and in-villa dining', 'Ngurah Rai airport transfer or private driver', 'In-villa Balinese massage and spa rituals'], rightItems: ['Intimate celebration or photoshoot hosting', 'Curated Uluwatu dining, surf, and wellness guide'] },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: 'gal-1', src: 'https://assets.lummi.ai/assets/Qmf4TDFP4etqV7PvC5bBpfC3GmDmycLywSz3fSVPmKSwUM?auto=format&w=1200', alt: 'Minimalist workspace with a wooden desk, laptop, and natural decor bathed in soft sunlight.' },
  { id: 'gal-2', src: 'https://assets.lummi.ai/assets/QmPL2wdLZiQJ5XJzTrBWRjJUPDnsXQuYKg5h661mbzU7wV?auto=format&w=1200', alt: 'Minimalist infinity pool with clear water, sleek white architecture, and light tiles under a serene sky.' },
  { id: 'gal-3', src: 'https://assets.lummi.ai/assets/QmRmL6Kq7NXNiYR6ha8MY8RcTvZBrxjZa5XGKqjfjXW3ZB?auto=format&w=1200', alt: 'Minimalist workspace setup on a light wooden desk bathed in natural sunlight.' },
  { id: 'gal-4', src: 'https://assets.lummi.ai/assets/QmR48oghGcq3u21Cq5h4C7mS6nWtk1EqSPwETutxDg1tBC?auto=format&w=1200', alt: 'Cozy minimalist bedroom with natural light, soft tones, and garden views through a large glass door.' },
  { id: 'gal-5', src: 'https://assets.lummi.ai/assets/QmYbKeKs8a7RPSZUsALqsxtZDwPggVq3wCdfGNgZH22763?auto=format&w=1200', alt: 'Serene bedroom with natural tones, wooden bed frame, cozy bedding, and a large window with sheer curtains.' },
  { id: 'gal-6', src: 'https://assets.lummi.ai/assets/Qmckw5mPN5wkrDTr9ma76Dek9cgBKeAbxnCDSZ4JSrTznG?auto=format&w=1200', alt: 'Vibrant green plant in a white pot on a wooden table bathed in sunlight with soft curtain shadows.' },
  { id: 'gal-7', src: 'https://assets.lummi.ai/assets/QmXSQLhYDhMXVNJAFHoD5heg6FsovZgCRbhSQcxK8vkg5n?auto=format&w=1200', alt: 'Minimalist wooden desk and chair with a ceramic mug against a sunlit beige wall and window.' },
  { id: 'gal-8', src: 'https://assets.lummi.ai/assets/QmRP1GouWDqKGa8X8Garx82Qr22W9pGcuFp73mSm73q7yL?auto=format&w=1200', alt: 'Minimalist bedroom with soft beige and white bedding, wooden headboard, and sunlit side table.' },
  { id: 'gal-9', src: 'https://assets.lummi.ai/assets/QmYexxReCnDfTdyY7aimLCmPQ1968CBbsuaRGe3tuRhggE?auto=format&w=1200', alt: 'Palm leaf shadows dancing over a turquoise swimming pool in warm sunlight.' },
  { id: 'gal-10', src: 'https://assets.lummi.ai/assets/QmdXBYSSFxLa9BRJuT9qfyVg5PpFCCdDdDcYKQs8dHzhdq?auto=format&w=1200', alt: 'Minimalist living room with beige tones, wooden furniture, sofa, coffee table, and natural light.' },
  { id: 'gal-11', src: 'https://assets.lummi.ai/assets/QmcwA7wznn3A37z3EmvwBer8QF5eM8MuCi7UeqFuSwEuQQ?auto=format&w=1200', alt: 'Minimalist living room with light sofa, wooden tables, and sheer curtains in soft natural daylight.' },
  { id: 'gal-12', src: 'https://assets.lummi.ai/assets/QmPDhvz4pposT29oVUe2koXv5BKNEjb54Wj2n9najHjpSX?auto=format&w=1200', alt: 'Minimalist spa interior with a sunken bathtub, neutral decor, and ocean views through glass doors.' },
  { id: 'gal-13', src: 'https://assets.lummi.ai/assets/QmeHw5KtEeZtbXqnYWk8TgVqQ9VBejwDbmFsv2YLyrXzw4?auto=format&w=1200', alt: 'Minimalist sunlit interior with a modern white lounge chair and ceramic vase casting soft wall shadows.' },
  { id: 'gal-14', src: 'https://assets.lummi.ai/assets/QmPwQzTE2RGa9KtdMXEUYZdvH4wYgo4hyJboFo2KxJaJ6d?auto=format&w=1200', alt: 'Sunlit minimalist interior with a modern wooden bench and soft geometric wall shadows.' },
];

export const GUEST_REVIEWS: GuestReview[] = [
  { id: 'rev-1', quote: '“The pool terrace is pure magic. We spent every morning there reading and listening to the ocean breeze.”', name: 'Liam M.', date: 'November 2025', avatar: 'https://assets.lummi.ai/assets/QmVe2N4Eu823xVBim6sKtvHsaGujfxBzF6G2GHSVoxKFxn?auto=format&w=200' },
  { id: 'rev-2', quote: '“Effortless luxury without pretense — that’s Soraya. Every moment here felt private, calm, and thoughtfully curated.”', name: 'Clara V.', date: 'October 2025', avatar: 'https://assets.lummi.ai/assets/QmbhJjAwXvYKTq4kXoukSDaBnKJ61qLtdcvEDBvWd2TTTt?auto=format&w=200' },
  { id: 'rev-3', quote: '“Soraya feels like a sanctuary built by someone who truly understands rest. We’re already planning our return to Bali.”', name: 'Sophie L.', date: 'September 2025', avatar: 'https://assets.lummi.ai/assets/QmY58eZ79vkEXBq9eYzNtDS8n31yfrrL22vGJwmoFTMF3k?auto=format&w=200' },
  { id: 'rev-4', quote: '“From airport pickup to check-out, everything was seamless. Nadia’s warm hospitality made our stay unforgettable.”', name: 'Rohan K.', date: 'August 2025', avatar: 'https://assets.lummi.ai/assets/QmRcEHgXfJK24t8J4BBFqtmh1MQ3fQDK1KQhc7V5ZbFj1A?auto=format&w=200' },
  { id: 'rev-5', quote: '“Ideal for our family getaway. The kids loved the infinity pool while we unwound on the shaded sunset terrace.”', name: 'The Tan Family', date: 'July 2025', avatar: 'https://assets.lummi.ai/assets/QmRKvcJGAZFbhQH9j6NUbnCqfzcAGfMY5HLJCsNwXJE2aL?auto=format&w=200' },
  { id: 'rev-6', quote: '“We’ve stayed across Uluwatu, and Soraya stands out for its warmth and balance. It feels like a serene home, not a rental.”', name: 'Grace W.', date: 'June 2025', avatar: 'https://assets.lummi.ai/assets/QmRueMdjpk9uBoHfcr5F5XCxUW6BB2jZYm35skzEwKTuFE?auto=format&w=200' },
  { id: 'rev-7', quote: '“Soraya is pure stillness. Every space feels intentional — from the soft morning sun to the tranquil pool view.”', name: 'Noa & Theo', date: 'May 2025', avatar: 'https://assets.lummi.ai/assets/QmQCCBcpNKC8eHSKVctftuxYy1LuMxbyzmzWdQCT51o3aq?auto=format&w=200' },
  { id: 'rev-8', quote: '“The architecture, the calm, the privacy — everything about Soraya exceeded expectations. A true Uluwatu gem.”', name: 'Julian B.', date: 'April 2025', avatar: 'https://assets.lummi.ai/assets/QmeY8bXkmrxxByzTWsP8yRx9ewuUPJb9Bw1v4oXHC41E9W?auto=format&w=200' },
  { id: 'rev-9', quote: '“We booked an in-villa chef dinner and it was unforgettable — open kitchen, warm lighting, and such a peaceful atmosphere.”', name: 'Lucas & Mia', date: 'March 2025', avatar: 'https://assets.lummi.ai/assets/QmPVruuG8UG8XDchgycxkHTS2vogoasmhaLp8D4ZRcospw?auto=format&w=200' },
  { id: 'rev-10', quote: '“Impeccable natural materials and the most comfortable beds ever. You can feel how much care went into every detail.”', name: 'Arjun & Tara', date: 'February 2025', avatar: 'https://assets.lummi.ai/assets/QmS12L2v5JN3qm3uDxSxaq6EuiLjR4ccKvEa53aRsXmekU?auto=format&w=200' },
  { id: 'rev-11', quote: '“We came for three nights and extended to a full week. Soraya has a grounding island energy that’s hard to leave.”', name: 'Chloe D.', date: 'January 2025', avatar: 'https://assets.lummi.ai/assets/QmYTxefbB5xVaPHuJrQ2sHsTC8kKNg7xEjsSFWpdGEC96f?auto=format&w=200' },
  { id: 'rev-12', quote: '“Smart lighting and seamless audio made evenings effortless. Modern comfort paired with total Bali tranquility.”', name: 'Hannah & Eli', date: 'December 2024', avatar: 'https://assets.lummi.ai/assets/QmYBQC7Ww4hgnGePfKyu8Dafp9FwbRjuqa9pkvMFnnr2vp?auto=format&w=200' },
];

export const FAQ_ITEMS: FaqItem[] = [
  { id: 'faq-1', question: 'Do you allow events or gatherings?', answer: 'Intimate dinners, wellness retreats, and small celebrations are welcome — please let us know in advance so we can arrange everything smoothly.' },
  { id: 'faq-2', question: 'Is early check-in or late check-out possible?', answer: 'We’re always happy to accommodate your flight schedule whenever possible. Early check-in or late check-out is subject to availability.' },
  { id: 'faq-3', question: 'Are pets allowed?', answer: 'Yes — well-behaved pets are welcome at Soraya. We kindly ask that you notify us ahead of arrival and keep them supervised indoors and by the pool.' },
  { id: 'faq-4', question: 'Is there staff on-site?', answer: 'Our local villa team is available daily for housekeeping and concierge support while always respecting your privacy.' },
  { id: 'faq-5', question: 'How do I get to Soraya?', answer: 'Soraya is located in Uluwatu, Bali, around 45 minutes from Ngurah Rai International Airport. Exact pin directions and private transfer options are sent upon booking.' },
];

export const MAIN_COLOR_SWATCHES: ColorSwatch[] = [
  { step: '25', hex: '#f9f9f9' }, { step: '50', hex: '#efefef' }, { step: '75', hex: '#e5e5e5' },
  { step: '100', hex: '#dddddd' }, { step: '200', hex: '#d2d2d2' }, { step: '300', hex: '#b5b5b5' },
  { step: '400', hex: '#9e9e9f' }, { step: '450', hex: '#8d8d8d' }, { step: '500', hex: '#808080' },
  { step: '550', hex: '#727273' }, { step: '600', hex: '#606061' }, { step: '700', hex: '#49494a' },
  { step: '800', hex: '#2e2f30' }, { step: '900', hex: '#222223' }, { step: '925', hex: '#191a1b' },
  { step: '950', hex: '#101112' }, { step: '975', hex: '#060708' },
];

export const ACCENT_COLOR_SWATCHES: ColorSwatch[] = [
  { step: '25', hex: '#fcfbfb' }, { step: '50', hex: '#f6f4f3' }, { step: '75', hex: '#f0edeb' },
  { step: '100', hex: '#eae5e2' }, { step: '200', hex: '#dfd9d3' }, { step: '300', hex: '#cfc4bc' },
  { step: '400', hex: '#beafa4' }, { step: '450', hex: '#b2a194' }, { step: '500', hex: '#a89586' },
  { step: '550', hex: '#958477' }, { step: '600', hex: '#817367' }, { step: '700', hex: '#62574e' },
  { step: '800', hex: '#453d37' }, { step: '900', hex: '#2c2723' }, { step: '925', hex: '#211d1a' },
  { step: '950', hex: '#151211' }, { step: '975', hex: '#090807' },
];
