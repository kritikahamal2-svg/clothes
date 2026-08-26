export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Dresses' | 'Tops' | 'Knitwear' | 'Outerwear' | 'Bottoms' | 'Accessories';
  rating: number;
  reviewCount: number;
  description: string;
  details: string[];
  shippingInfo: string;
  badge?: string;
  colors: { name: string; hex: string; bgClass: string }[];
  sizes: string[];
  disabledSizes?: string[];
  images: string[];
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  color: string;
  size: string;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'In Transit' | 'Shipped' | 'Delivered' | 'Processing';
  itemCount: number;
  items: {
    name: string;
    image: string;
    price: number;
    size: string;
    color: string;
    qty: number;
  }[];
  trackingNumber: string;
  carrier: string;
  estimatedDelivery: string;
}

export interface UserAddress {
  id: string;
  name: string;
  street: string;
  suite: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 'ethereal-silk-slip',
    name: 'The Ethereal Silk Slip',
    price: 145.0,
    category: 'Dresses',
    rating: 4.8,
    reviewCount: 124,
    description:
      'Crafted from liquid-like mulberry silk, this bias-cut slip dress drapes effortlessly over the body. An understated essential designed for slow, intentional living.',
    details: [
      '100% Grade 6A Mulberry Silk (19 Momme)',
      'Delicate adjustable spaghetti straps',
      'Flattering diagonal bias-cut silhouette',
      'French seam interior finishing',
      'Dry clean or gentle hand wash cold with silk detergent'
    ],
    shippingInfo:
      'Complimentary carbon-neutral standard shipping on all domestic orders over $200. Express courier (1-2 business days) available at checkout.',
    badge: 'Bestseller',
    colors: [
      { name: 'Blush', hex: '#f4c2c2', bgClass: 'bg-[#f4c2c2]' },
      { name: 'Cream', hex: '#fef8f3', bgClass: 'bg-[#fef8f3]' },
      { name: 'Midnight', hex: '#1a1a1a', bgClass: 'bg-[#1a1a1a]' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    disabledSizes: ['XL'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD-f2FgtlwznucSH6CaCO5Scsj6jBpo2k8wRgIaOxLaOc4LLIXzaLplcGWyKj-kl6E5wO3ly32ReWv3i0_ZPT2bMCQami0CU5J-pzriWIMwnb_UN5Kx-4tVLt75kD6vTtOopRqyVIKaewKofyttq4oz8V9DkcHOHuMZW2L7j18lRPG8Tnj4U34Y30wB0H-6uFWJFd-HyJcaVWtIIep_6shsVonVT_QAuPq0Rl2_43Qph2UmtcF65HE7bA',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDPSLv58kI8g2or8mdCaYSthq7KWzdZZYUVVT4TTffNl3j6PydJx-VMLuWkBh6QF6jomO1CUAgMVfSiC8S3uPI6e0-55QpUIBC2Hnmic594bgOXAnXHR1KMG7r8SF3cHxlV0RtaC4jqMEvQWNJokW-QKx3g90Qqsxuk120MJeNXBEfC-XoR2yOi3sF6Q6dorltLit87_MUsTjp6p-c1ka4sq13h90FCtIE2kQP9LWl-vHo5hs5BmKYzGQ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCsohixwMF-ahI4pYTKTktTgEVAD2-M5AqZJh2nuVsXm1M_axZTQV1Zy4ShnxJ131UVtsXIi7O3KwBzdbZEFrGgH9USM7ghmeu5jQV1gNe40g_lDLVMydRnFbklfIO1pvJAcDd6YMTydqgDs3GyQ5_-la4f4BLwMCN7u7-d80rFlOZ-pD0khLTRrBLwHZHpgJMH6Aam3W5RjPeo_o162pkS6b4GH-rPxnEKp9BWMVREA9M3bVJmfXL_Dw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuArZBlPBx6-ScKwuND6Qw9IXtL5Q-jlFQ7dFSPYavGG0KRzPmQZuoq_C2zMn1-otIOC0EeipcBXpnDWh3ztAHyQf2Ey7sooN9Fv8mmCEDhqafPfWcRJnv56L4x2ie44LNmc8YCt0OVuAWQ0VsIA46u9fsg4rHKhlc4QmZmuTIqlqutAnqUCso_MWrsoNLk5VbsCBKSgoP6H_BHw6tuQkmORBmMy4jyrwLVF02q59BhOP3xsS1WNAnitTQ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD8kHWvN_S7sJ2WLyze2Q-rfTsLtsL5WQOUfeeQjqtrQTD0NmQQ6luMeDfjmFyzczawdYhRR2UOsfWJ7c_AM-WaloXLAirAlMcUrm1-7h4SsQN_f9y0B6OI7uU-y8mnskjyMivsxnro7ZGyajZZPQMEKSI8ZZWgIQvtyA7kenxGZ4EFViDMJKbiB0NELzrXj-3ObQH3Pjq1ZXw3Ce1FOWDJvEkjqd06TEPJh6nkD7gPIaMhH_OmKZ2VkQ'
    ]
  },
  {
    id: 'ivory-trench',
    name: 'The Ivory Trench',
    price: 345.0,
    category: 'Outerwear',
    rating: 4.9,
    reviewCount: 88,
    description:
      'A masterclass in tailored architecture. Spun from double-faced virgin wool and cashmere blend with a relaxed drop-shoulder and horn button fasteners.',
    details: [
      '80% Virgin Wool, 20% Mongolian Cashmere',
      'Unlined double-face finish with hand-sewn edges',
      'Removable tonal waist tie belt',
      'Deep welt pockets and notched lapels'
    ],
    shippingInfo: 'Ships in custom breathable cotton garment dust bag.',
    badge: 'New In',
    colors: [
      { name: 'Ivory', hex: '#F9F6F1', bgClass: 'bg-[#F9F6F1]' },
      { name: 'Taupe', hex: '#827473', bgClass: 'bg-[#827473]' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCvsh6EfGRhAoonE9WUJ8SFU6J9-ao24uEHC7MqEh5eU2Nrjv1qdg7KsGAXNJ_qucMdc17edlhtL6j5ln4YvZMA4lq3cOsOKX08aSCdNA0gJ8bJvcUtTMRSXN1KY34kOcJ8qvUsTMbOiHOxWWnbfqZiJsUm3rFtPAxb9nXgeQBinefZimWl_VVhI2LXVd3FCyvIO8TThm390ZsSPKwC6R9iLNGkwMKyBgfLa-C2TwGTZ3bZp12X9tpwFQ'
    ]
  },
  {
    id: 'silk-slip-dress-cowl',
    name: 'Silk Slip Dress',
    price: 220.0,
    category: 'Dresses',
    rating: 4.7,
    reviewCount: 96,
    description:
      'Effortless cowl neckline that catches the light with subtle iridescence. An exquisite evening dress crafted for timeless sophistication.',
    details: [
      '100% Pure Mulberry Silk',
      'Soft cowl front with low scooped back',
      'Ankle skimming midi length'
    ],
    shippingInfo: 'Complimentary shipping & 30-day returns.',
    colors: [
      { name: 'Blush', hex: '#F4C2C2', bgClass: 'bg-[#F4C2C2]' },
      { name: 'Ivory', hex: '#F9F6F1', bgClass: 'bg-[#F9F6F1]' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCRwlM1ddff8hqlRdlvyaEokoldiH0XaG06kxoSEFFXA6IoH-nzGAIAKIqkfGFwwkmyCuP6xygCMMBUMjqqFGJJxsehF0CACNurrmdk-Cv0ACBMds02enX2MWOcn8HuDRowsCDEujSiC1S2Ut1YWU4Qyp0Z1Vhl0O5C6Fz1gvtE8Uv7NPTxWP2tu-gpAjqFnAhBNmaMdxTkijyovoOr437SsBF7nXoHtNoivTgPGeN2v2a6M7jgfvbd6w'
    ]
  },
  {
    id: 'structured-noir-blazer',
    name: 'Structured Noir Blazer',
    price: 295.0,
    category: 'Outerwear',
    rating: 5.0,
    reviewCount: 64,
    description:
      'Sharp tailoring meeting fluid movement. Sculpted waistline and peaked lapels that redefine modern evening suiting.',
    details: [
      'Italian stretch wool blend',
      'Internal cupro lining for seamless layering',
      'Single button closure with horn button'
    ],
    shippingInfo: 'Shipped in kri.clo signature presentation box.',
    colors: [
      { name: 'Noir', hex: '#1A1A1A', bgClass: 'bg-[#1A1A1A]' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD9saPSf0YoPOHFk_8TWrtG83NktkELMi_H4ykPYqCSmD-ns2G9OWH6SVvXHjCrbCQPb3A_rJPscOicFZjJWXWu4qWkOy9d_Pc0F6rNOeflCMLgV2qoDnVAu48Xp387MWHCdeI0YYOhirJKvmpAxVSpvOSLid5Gcvu1Ddf5mjCTimhhQryAbZ9boWJZtiMOD4xBAAoeOBbmlzuu60uGkOwD9lvZWEtoB79OoNuh0g8tGf2ORt_pmP1MqQ'
    ]
  },
  {
    id: 'oversized-cashmere-knit',
    name: 'Oversized Cashmere Knit',
    price: 410.0,
    category: 'Knitwear',
    rating: 4.9,
    reviewCount: 52,
    description:
      'Spun from ultra-fine 7-gauge organic Mongolian cashmere. Features ribbed trims and a sumptuous relaxed fit.',
    details: [
      '100% Certified Organic Cashmere',
      '7-gauge chunky waffle cable stitch',
      'Sustainably sourced and traceable yarn'
    ],
    shippingInfo: 'Includes natural cedar moth-repellent ball & dust bag.',
    colors: [
      { name: 'Taupe', hex: '#827473', bgClass: 'bg-[#827473]' },
      { name: 'Ivory', hex: '#F9F6F1', bgClass: 'bg-[#F9F6F1]' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAcT2K1B3AmxwqLJhSQk-l-P9SaeCw-U9cmAPTA3-W99ecHR5YnilZNZ_57cB5CqTo610ztZMcGZO41CUgzDxWDLsLjxOE7MtC37TGsLu_Ho9Jfqsh5CJAy-IXbWVZisUWlucVv3xGegSho7nyj-nRlnjo-9PLYUWqBvI9I5Vj4C6hels5QTo0RY7aCerM8tymvcan8yHsYNteYvjO2WX1B4zmtHR0xKC5YdtZgmDchIca9c0jq8hO4rw'
    ]
  },
  {
    id: 'pleated-wide-leg-trouser',
    name: 'Pleated Wide-Leg Trouser',
    price: 185.0,
    category: 'Bottoms',
    rating: 4.8,
    reviewCount: 79,
    description:
      'Flowing high-rise trousers tailored with inverted front pleats and fluid wide-leg drape in crisp crepe de chine.',
    details: [
      'Tencel lyocell & linen blend',
      'Concealed zip fly and tab closure',
      'High-waisted fit with deep pockets'
    ],
    shippingInfo: 'Standard 3-5 day delivery.',
    badge: 'Low Stock',
    colors: [
      { name: 'Cream', hex: '#F9F6F1', bgClass: 'bg-[#F9F6F1]' },
      { name: 'Black', hex: '#1A1A1A', bgClass: 'bg-[#1A1A1A]' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCS4Uqd3jTdvDrt4wW9d8emW68EJTMTcioE-U0eVwjTdpt9y6kZdoq9CEqWt3eY6RdnSGHA7ta-JxoBORA4EwBdksmJjp8Mw3aIobRc_s5ZMFgl833QVeRhwLOzAD6Ue-HZ7Z6P1BxYxDzm3mKu_yq32uggfZAo-pLOCuLNTB65i0pIytBbK2BfeU5YOK4dU6kMWpaEhf-mmwlfORVEm6oAApOu1sHeZCX3ynZxQHljCctgMwLqXUTq1A'
    ]
  },
  {
    id: 'sheer-organza-blouse',
    name: 'Sheer Organza Blouse',
    price: 150.0,
    category: 'Tops',
    rating: 4.6,
    reviewCount: 41,
    description:
      'Delicate high-neck blouse featuring ethereal translucent organza sleeves and gathered cuffs for understated luxury.',
    details: [
      '100% Silk Organza with cotton camisole underlay',
      'Keyhole back button closure',
      'Soft mandarin collar'
    ],
    shippingInfo: 'Complimentary shipping on orders over $200.',
    colors: [
      { name: 'Ivory', hex: '#F9F6F1', bgClass: 'bg-[#F9F6F1]' },
      { name: 'Blush', hex: '#F4C2C2', bgClass: 'bg-[#F4C2C2]' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC_2kw8rZ-5Uhjzosok-ywbn3BkLjL4qzYiA3sm-6DqQJcRbWJZWKZuSNaL9cHX3Om2eatOaYhRGrRWRQXollodIB8Dk2CYSoeBOWjfp1NT6NvyYuKJHLuYCiyuKGg_W0fu3xtf55jfv5MzrcU8Vh8maXlUs_D7sdxxZQOy7oZy2zx3xTyAoUwWQ0_fxUGPZlHLovjCWq2Dezs50OyUkOEDKPQYiL3kq1_Tw-OrqNLW8tuuh5gNC62zkA'
    ]
  }
];

export const INITIAL_CART_ITEMS: CartItem[] = [
  {
    id: 'cart-1',
    productId: 'ethereal-silk-slip',
    name: 'The Bias Cut Silk Slip',
    price: 245.0,
    color: 'Pearl',
    size: 'S',
    quantity: 1,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB3H2W8osoGmkDHnzfIbVEMlEvqE6n-5nul8rLnJ5Zso0_OI3i98raPGjCjrzonufxFdG60Kl-laXY35aVmIWv7IeB7gR08vEMl4A2vnAFJapWgaBUbvuki4IbdLpVm3PcQMAb9v8uCdY9iYzYfiPamX4nhjW8HT0ULAqXUHSPqcYOslae0gu18kvq1zQIVHeTtOaxp0FWw8qCGpuQDjGXYxH3gVPXVbI-7ntHuNvbgih_GMg9tnpVMBQ'
  },
  {
    id: 'cart-2',
    productId: 'structured-midi-tote',
    name: 'Structured Midi Tote',
    price: 390.0,
    color: 'Espresso',
    size: 'OS',
    quantity: 1,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBuRAP8yQHuCMfH4oBFmv93NyO7h8cgico-S88vIPS8yPZjg3HySrVMB_LJYWMIXi45bHb6weLPCDzs5ex4HvU7tzP3LoLx3Ys5y4f9b_e5ZV3onQy5kot3SHrQpsYXkJw3Gpm8siD7zSeLvI_XvXIP2OkoPBzSeENbp843iBh2jPY6kYr7qE5Nvb9HxPrBLJ1uh2Q8LDoDr1Yi9QxP-9PFFsk3o0UJnwWJzW_hALeGVUQjxgfZj6vi-g'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: '#KC-9824',
    date: 'Oct 12, 2024',
    total: 425.0,
    status: 'Shipped',
    itemCount: 2,
    trackingNumber: '1Z9999999999999999',
    carrier: 'FedEx Priority',
    estimatedDelivery: 'Oct 16, 2024 by 4:00 PM',
    items: [
      {
        name: 'Silk Georgette Blouse',
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCaml_YdIqKPYAsJgcRIKgcppWeKds3xoggzyn4Kgi4AnME8FjK77wPmArr-Kl9bcCwS-_t3K5mPd1O07Te3zNmmkP2d6RvawRJvsH9yHDfQ6cvFQAbACvNCDCrioEI8rBq0VWQVmD134OKSKUnFkKbkEK3kll4iqtKj0z_KVU3DAQlBcDhIvwTsJt0FCzddPIzUJV_Ne0NTjl9B8LZE8yNfuzcwkYYSbGsnfbYmT3CkneD5d22Ou6WCA',
        price: 280.0,
        size: 'S',
        color: 'Champagne',
        qty: 1
      },
      {
        name: 'Tailored Wide Trousers',
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuAHohnq1uqz7IvtcKMQjhtKpJpVsKuu43qLeGM3M5kJINDpjTIVbSelSSKQrXrsE7sE-RH4HcR37PA18mav72kn1TgPwPMEsesVJRcPFWbHW3HIEgt24oBT4I9sMk7IawfkeOnw5xlpPVSI-RJSt6vELMK6IqIoVYIJyNuz_nSwrfrgFxA-_8yKzuYMz7mBHXCQmJZtU8XLj0pU49QxX6EfWc7uzd3OXpJLbjOV523lmLvNu3EylGQJTQ',
        price: 145.0,
        size: '4',
        color: 'Charcoal',
        qty: 1
      }
    ]
  },
  {
    id: '#KC-9751',
    date: 'Sep 04, 2024',
    total: 180.0,
    status: 'Delivered',
    itemCount: 1,
    trackingNumber: '1Z8888888888888888',
    carrier: 'DHL Express',
    estimatedDelivery: 'Delivered Sep 06, 2024',
    items: [
      {
        name: 'Silk Bias Camisole',
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCFK1JFIdL8IOzQA1ZPmaR3k4XID3ZswLgQvd5mglx6vcT8j86XxKZh-alJ4kupamFEa9vVGVs6_xZAgoftJh39k7lP5MpExNbtObScivE8O5FvLyROIZ851ChkaPLl6wenGXOA7sk4TAD-Hu381H5jF0AFBj78x6i4vQjPldWM6K2jFhj61llysRp7kC05NVXJIdxadVqlestpQmjwyL6jzQ96Fhge4qs96rfhe_nO2h4AeDGqhPQ3NQ',
        price: 180.0,
        size: 'S',
        color: 'Taupe',
        qty: 1
      }
    ]
  },
  {
    id: '#KC-9620',
    date: 'Aug 18, 2024',
    total: 650.0,
    status: 'Delivered',
    itemCount: 2,
    trackingNumber: '1Z7777777777777777',
    carrier: 'FedEx Signature',
    estimatedDelivery: 'Delivered Aug 21, 2024',
    items: [
      {
        name: 'The Ivory Trench',
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCvsh6EfGRhAoonE9WUJ8SFU6J9-ao24uEHC7MqEh5eU2Nrjv1qdg7KsGAXNJ_qucMdc17edlhtL6j5ln4YvZMA4lq3cOsOKX08aSCdNA0gJ8bJvcUtTMRSXN1KY34kOcJ8qvUsTMbOiHOxWWnbfqZiJsUm3rFtPAxb9nXgeQBinefZimWl_VVhI2LXVd3FCyvIO8TThm390ZsSPKwC6R9iLNGkwMKyBgfLa-C2TwGTZ3bZp12X9tpwFQ',
        price: 345.0,
        size: 'M',
        color: 'Ivory',
        qty: 1
      },
      {
        name: 'Structured Noir Blazer',
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuD9saPSf0YoPOHFk_8TWrtG83NktkELMi_H4ykPYqCSmD-ns2G9OWH6SVvXHjCrbCQPb3A_rJPscOicFZjJWXWu4qWkOy9d_Pc0F6rNOeflCMLgV2qoDnVAu48Xp387MWHCdeI0YYOhirJKvmpAxVSpvOSLid5Gcvu1Ddf5mjCTimhhQryAbZ9boWJZtiMOD4xBAAoeOBbmlzuu60uGkOwD9lvZWEtoB79OoNuh0g8tGf2ORt_pmP1MqQ',
        price: 305.0,
        size: 'S',
        color: 'Noir',
        qty: 1
      }
    ]
  }
];

export const INITIAL_ADDRESS: UserAddress = {
  id: 'addr-default',
  name: 'Eleanor Vance',
  street: '1284 Editorial Avenue',
  suite: 'Suite 3B',
  city: 'New York',
  state: 'NY',
  zip: '10012',
  country: 'United States',
  phone: '+1 (212) 555-0198',
  isDefault: true
};
