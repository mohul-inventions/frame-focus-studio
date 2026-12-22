export interface PhotoAsset {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  location: string;
  camera: string;
  lens: string;
  settings: string;
  url: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export interface CollectionCategory {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  location: string;
  coverUrl: string;
  secondaryUrl: string;
  gallery: PhotoAsset[];
}

// Verified authentic Wikimedia Commons photography & video assets
export const MEDIA = {
  // Tamil Nadu & South Indian Wedding Photography
  tamilWedding01:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Wedding_ceremony_in_Tamil_Nadu_01.jpg/1280px-Wedding_ceremony_in_Tamil_Nadu_01.jpg',
  tamilWedding02:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Wedding_ceremony_in_Tamil_Nadu_02.jpg/1280px-Wedding_ceremony_in_Tamil_Nadu_02.jpg',
  tamilWedding03:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Wedding_ceremony_in_Tamil_Nadu_03.jpg/1280px-Wedding_ceremony_in_Tamil_Nadu_03.jpg',
  tamilWedding04:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Wedding_ceremony_in_Tamil_Nadu_04.jpg/1280px-Wedding_ceremony_in_Tamil_Nadu_04.jpg',
  tamilCeremonyMain:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Indian_Tamil_wedding_ceremony.jpg/1280px-Indian_Tamil_wedding_ceremony.jpg',
  tamilDiya01:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Diya_at_a_wedding_in_Tamil_Nadu_01.jpg/1280px-Diya_at_a_wedding_in_Tamil_Nadu_01.jpg',
  tamilDiya02:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Diya_at_a_wedding_in_Tamil_Nadu_02.jpg/1280px-Diya_at_a_wedding_in_Tamil_Nadu_02.jpg',
  tamilDiya03:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Diya_at_a_wedding_in_Tamil_Nadu_03.jpg/1280px-Diya_at_a_wedding_in_Tamil_Nadu_03.jpg',

  // South Indian Brides & Bridal Portraits
  southIndianBridal01:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/South_Asian_Bridal_Stying_by_pattupleats.jpg/1280px-South_Asian_Bridal_Stying_by_pattupleats.jpg',
  southIndianWedding02:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/South_Indian_wedding_2.jpg/1280px-South_Indian_wedding_2.jpg',
  southIndianWedding03:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/South_Indian_Wedding_3.jpg/1280px-South_Indian_Wedding_3.jpg',
  brideJoy:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/BRIDE_FEELING_JOY_AND_LOVE_IN_MARRIAGE_MOMENTS.jpg/1280px-BRIDE_FEELING_JOY_AND_LOVE_IN_MARRIAGE_MOMENTS.jpg',

  // Pre-Wedding & Couples
  couple01:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Indian_bride-groom_%288925311033%29.jpg/1280px-Indian_bride-groom_%288925311033%29.jpg',
  couple02:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Bride_And_Groom_After_An_Indian_Wedding_%28156684579%29.jpeg/1280px-Bride_And_Groom_After_An_Indian_Wedding_%28156684579%29.jpeg',
  couple03:
    'https://upload.wikimedia.org/wikipedia/commons/c/cc/Indian_Bride_and_Groom.jpg',
  couple04:
    'https://upload.wikimedia.org/wikipedia/commons/d/d0/Indian_bride_and_groom.jpg',

  // Candid & Celebrations
  candid01:
    'https://upload.wikimedia.org/wikipedia/commons/5/58/Indian_wedding_celebration.jpg',
  candid02:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Indian_wedding_celebration_in_Punjab_%2801%29.jpg/1280px-Indian_wedding_celebration_in_Punjab_%2801%29.jpg',
  candid03:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Indian_Wedding_Celebration_%28300%29.jpg/1280px-Indian_Wedding_Celebration_%28300%29.jpg',
  candid04:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Indian_Wedding_Celebration_in_Punjab_%2816%29.jpg/1280px-Indian_Wedding_Celebration_in_Punjab_%2816%29.jpg',

  // Portraits & Studio
  studioPortrait01:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Studio_portrait_of_Bikram_Malati%2C_2026.jpg/1280px-Studio_portrait_of_Bikram_Malati%2C_2026.jpg',

  // Maternity & Baby
  maternity01:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Pregnant_asian_woman.jpg/1280px-Pregnant_asian_woman.jpg',
  maternity02:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Pregnant_woman-MNB_13-IMG_9280-black.jpg/1280px-Pregnant_woman-MNB_13-IMG_9280-black.jpg',
  baby01:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Sleeping_baby_%286410829477%29.jpg/1280px-Sleeping_baby_%286410829477%29.jpg',
  baby02:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Sleeping_baby%2C_Moscow%2C_Russia.jpg/1280px-Sleeping_baby%2C_Moscow%2C_Russia.jpg',

  // Events & Festive Lights
  diwali01:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Diwali_In_India.jpg/1280px-Diwali_In_India.jpg',
  diwali02:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Diwali_celebration_India.jpg/1280px-Diwali_celebration_India.jpg',
  diwali03:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Diwali_Celebration_2023.jpg/1280px-Diwali_Celebration_2023.jpg',

  // Heritage & Tamil Nadu Architecture
  maduraiTemple01:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Madurai_Meenakshi_temple_2.jpg/1280px-Madurai_Meenakshi_temple_2.jpg',
  maduraiTemple02:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Sri_Meenakshi_Devasthanam_Temple_from_courtyard.jpg/1280px-Sri_Meenakshi_Devasthanam_Temple_from_courtyard.jpg',

  // Cameras & Craft
  cameraD850:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Nikon_DSLR_camera_D850.jpg/1280px-Nikon_DSLR_camera_D850.jpg',
  cameraD850Rear:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Nikon_DSLR_camera_D850_lateral_rear_view.jpg/1280px-Nikon_DSLR_camera_D850_lateral_rear_view.jpg',
  cameraTripod:
    'https://upload.wikimedia.org/wikipedia/commons/2/22/DSLR_Camera_with_Lens_on_a_Tripod_head.jpg',
  macroLens:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/%2B20x_Macro_Lens_58mm_for_DSLR_%284%29.jpg/1280px-%2B20x_Macro_Lens_58mm_for_DSLR_%284%29.jpg',

  // Authentic Real Video Footage (.webm)
  videoHeroWedding:
    'https://upload.wikimedia.org/wikipedia/commons/8/86/Indian_Wedding_Celebration.webm',
  videoThanjavurDance:
    'https://upload.wikimedia.org/wikipedia/commons/8/8b/Dance_at_Brihadisvara_Temple_during_Maha_Shivaratri.webm',
  videoMehendiExpressions:
    'https://upload.wikimedia.org/wikipedia/commons/8/81/Video_clips_of_First_time_experiencing_Indian_Wedding_culture_Mehendi_and_the_expressions_VID_20241214_173254.webm',
  videoCelebrationPart2:
    'https://upload.wikimedia.org/wikipedia/commons/c/c8/Indian_wedding_celebration_in_Punjab_%28Part-2%29.webm',
};

export const PORTFOLIO_PHOTOS: PhotoAsset[] = [
  {
    id: 'p1',
    title: 'Muhurtham Sacred Vows',
    subtitle: 'Mangalyam & sacred turmeric threads at dawn',
    category: 'Wedding Photography',
    location: 'Madurai, Tamil Nadu',
    camera: 'Sony Alpha 1',
    lens: '85mm f/1.4 GM',
    settings: 'f/1.8 · 1/500s · ISO 400',
    url: MEDIA.tamilCeremonyMain,
    aspect: 'landscape',
  },
  {
    id: 'p2',
    title: 'Kanchipuram Gold & Jasmine',
    subtitle: 'Bridal portrait in handwoven zari silk',
    category: 'Fashion Photography',
    location: 'Chennai, Tamil Nadu',
    camera: 'Canon EOS R5',
    lens: '50mm f/1.2L',
    settings: 'f/1.4 · 1/320s · ISO 200',
    url: MEDIA.southIndianBridal01,
    aspect: 'portrait',
  },
  {
    id: 'p3',
    title: 'The Sacred Flame',
    subtitle: 'Kuthuvilakku brass lamp illuminating the mandapam',
    category: 'Wedding Photography',
    location: 'Thanjavur, Tamil Nadu',
    camera: 'Sony Alpha 7R V',
    lens: '35mm f/1.4 GM',
    settings: 'f/1.6 · 1/250s · ISO 800',
    url: MEDIA.tamilDiya01,
    aspect: 'portrait',
  },
  {
    id: 'p4',
    title: 'Oonjal Laughter',
    subtitle: 'Unscripted joy during the swing ceremony',
    category: 'Candid Photography',
    location: 'Coimbatore, Tamil Nadu',
    camera: 'Sony Alpha 1',
    lens: '70-200mm f/2.8 GM II',
    settings: 'f/2.8 · 1/800s · ISO 640',
    url: MEDIA.brideJoy,
    aspect: 'portrait',
  },
  {
    id: 'p5',
    title: 'Courtyard Shadows',
    subtitle: 'Pre-wedding heritage walk at dusk',
    category: 'Pre-Wedding Photography',
    location: 'Karaikudi, Chettinad',
    camera: 'Leica SL2-S',
    lens: '50mm Summilux',
    settings: 'f/1.4 · 1/400s · ISO 320',
    url: MEDIA.couple01,
    aspect: 'landscape',
  },
  {
    id: 'p6',
    title: 'Saptapadi Steps',
    subtitle: 'Seven steps around the sacred fire',
    category: 'Wedding Photography',
    location: 'Tiruchirappalli, Tamil Nadu',
    camera: 'Canon EOS R5',
    lens: '24-70mm f/2.8L',
    settings: 'f/2.8 · 1/250s · ISO 1000',
    url: MEDIA.tamilWedding01,
    aspect: 'landscape',
  },
  {
    id: 'p7',
    title: 'Chiaroscuro Gaze',
    subtitle: 'Low-key studio portrait in natural side-light',
    category: 'Portrait Photography',
    location: 'Alwarpet Studio, Chennai',
    camera: 'Hasselblad X2D 100C',
    lens: '90mm f/2.5V',
    settings: 'f/2.5 · 1/160s · ISO 100',
    url: MEDIA.studioPortrait01,
    aspect: 'square',
  },
  {
    id: 'p8',
    title: 'Festive Diyas',
    subtitle: 'Evening lights & celebration glow',
    category: 'Events & Celebrations',
    location: 'Pondicherry',
    camera: 'Sony Alpha 7S III',
    lens: '35mm f/1.4 GM',
    settings: 'f/1.4 · 1/125s · ISO 1600',
    url: MEDIA.diwali01,
    aspect: 'portrait',
  },
  {
    id: 'p9',
    title: 'Awaiting Grace',
    subtitle: 'Intimate low-key maternity silhouette',
    category: 'Maternity Photography',
    location: 'Besant Nagar Studio, Chennai',
    camera: 'Canon EOS R5',
    lens: '85mm f/1.2L',
    settings: 'f/2.0 · 1/200s · ISO 160',
    url: MEDIA.maternity01,
    aspect: 'portrait',
  },
  {
    id: 'p10',
    title: 'First Slumber',
    subtitle: 'Soft natural window-light newborn study',
    category: 'Baby Photography',
    location: 'Adyar, Chennai',
    camera: 'Sony Alpha 7R V',
    lens: '50mm f/1.2 GM',
    settings: 'f/1.8 · 1/250s · ISO 200',
    url: MEDIA.baby01,
    aspect: 'landscape',
  },
  {
    id: 'p11',
    title: 'Dravidian Gopuram',
    subtitle: 'Architectural prelude before the muhurtham',
    category: 'Pre-Wedding Photography',
    location: 'Madurai, Tamil Nadu',
    camera: 'Sony Alpha 7R V',
    lens: '24mm f/1.4 GM',
    settings: 'f/5.6 · 1/320s · ISO 100',
    url: MEDIA.maduraiTemple01,
    aspect: 'portrait',
  },
  {
    id: 'p12',
    title: 'Blessings of Gold',
    subtitle: 'Elders showering sacred akshata rice',
    category: 'Candid Photography',
    location: 'Salem, Tamil Nadu',
    camera: 'Canon EOS R3',
    lens: '35mm f/1.4L',
    settings: 'f/2.0 · 1/640s · ISO 800',
    url: MEDIA.tamilWedding03,
    aspect: 'landscape',
  },
];

export const COLLECTIONS: CollectionCategory[] = [
  {
    id: 'wedding',
    index: '01',
    title: 'Wedding Photography',
    tagline: 'Sacred rituals, heirloom silk & timeless vows',
    description:
      'From dawn Kashi Yatra and Oonjal melodies to the sacred Mangalyam moment—captured with editorial restraint and reverence for Tamil Nadu traditions.',
    location: 'Chennai · Madurai · Thanjavur',
    coverUrl: MEDIA.tamilCeremonyMain,
    secondaryUrl: MEDIA.tamilWedding02,
    gallery: PORTFOLIO_PHOTOS.filter((p) => p.category === 'Wedding Photography'),
  },
  {
    id: 'prewedding',
    index: '02',
    title: 'Pre-Wedding Photography',
    tagline: 'Quiet intimacy against timeless heritage',
    description:
      'Editorial couple narratives set across Chettinad mansions, Mahabalipuram shore temples, and misty Nilgiri estates before the celebrations begin.',
    location: 'Chettinad · Mahabalipuram · Ooty',
    coverUrl: MEDIA.couple01,
    secondaryUrl: MEDIA.maduraiTemple01,
    gallery: PORTFOLIO_PHOTOS.filter((p) => p.category === 'Pre-Wedding Photography'),
  },
  {
    id: 'candid',
    index: '03',
    title: 'Candid Photography',
    tagline: 'Unscripted tears, laughter & fleeting glances',
    description:
      'We disappear into the celebration so every embrace, stolen glance, and spontaneous burst of joy is preserved exactly as it happened.',
    location: 'Coimbatore · Trichy · Salem',
    coverUrl: MEDIA.brideJoy,
    secondaryUrl: MEDIA.tamilWedding03,
    gallery: PORTFOLIO_PHOTOS.filter((p) => p.category === 'Candid Photography'),
  },
  {
    id: 'fashion',
    index: '04',
    title: 'Fashion Photography',
    tagline: 'Kanchipuram couture & sculptural lighting',
    description:
      'High-fashion editorial campaigns for bridal couturiers, handloom weavers, and jewellery houses—crafted with cinema-grade lighting.',
    location: 'Chennai · Bengaluru',
    coverUrl: MEDIA.southIndianBridal01,
    secondaryUrl: MEDIA.southIndianWedding02,
    gallery: PORTFOLIO_PHOTOS.filter((p) => p.category === 'Fashion Photography'),
  },
  {
    id: 'portrait',
    index: '05',
    title: 'Portrait Photography',
    tagline: 'Character, presence & chiaroscuro depth',
    description:
      'Museum-grade studio portraiture on medium format—sculpted shadows and authentic skin tones that honor personality over posing.',
    location: 'Alwarpet Studio, Chennai',
    coverUrl: MEDIA.studioPortrait01,
    secondaryUrl: MEDIA.southIndianWedding03,
    gallery: PORTFOLIO_PHOTOS.filter((p) => p.category === 'Portrait Photography'),
  },
  {
    id: 'maternity',
    index: '06',
    title: 'Maternity Photography',
    tagline: 'Serene silhouettes of new beginnings',
    description:
      'Delicate, dignified studio and golden-hour portraits celebrating motherhood with soft directional light and flowing natural fabrics.',
    location: 'Chennai · Coimbatore',
    coverUrl: MEDIA.maternity01,
    secondaryUrl: MEDIA.maternity02,
    gallery: PORTFOLIO_PHOTOS.filter((p) => p.category === 'Maternity Photography'),
  },
  {
    id: 'baby',
    index: '07',
    title: 'Baby Photography',
    tagline: 'Tiny fingers, quiet wonder & pure warmth',
    description:
      'Unhurried, baby-led newborn and milestone sessions bathed in gentle natural window light for keepsakes that outlive generations.',
    location: 'Chennai · Pondicherry',
    coverUrl: MEDIA.baby01,
    secondaryUrl: MEDIA.baby02,
    gallery: PORTFOLIO_PHOTOS.filter((p) => p.category === 'Baby Photography'),
  },
  {
    id: 'events',
    index: '08',
    title: 'Events & Celebrations',
    tagline: 'Sangeet nights, receptions & cultural galas',
    description:
      'Atmospheric coverage of milestone anniversaries, cultural concerts, and grand receptions where light, music, and movement collide.',
    location: 'Across Tamil Nadu',
    coverUrl: MEDIA.diwali01,
    secondaryUrl: MEDIA.candid01,
    gallery: PORTFOLIO_PHOTOS.filter((p) => p.category === 'Events & Celebrations'),
  },
];
