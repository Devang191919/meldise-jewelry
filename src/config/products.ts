import { images } from './images'

export interface Product {
  id: string
  name: string
  price: number
  collection: string
  image: string
  hoverImage?: string
  description?: string
}

export const products: Product[] = [
  {
    id: 'linear-baguette-ring',
    name: 'Linear Baguette Ring',
    price: 1250,
    collection: 'ladies-rings',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAj4pqHbmmltWKumq345vmSmfKa3PpL2J57s1J6kWsdyX5EP1cWkj_MbJYmjLOD29aOrNFi-_TjNjjNKMqe0WVe-dRZ_LxuSWWJNtHllAbFkEfQn8zXknmrdke9MW1Z2xie4jVVI2OfU7iCoWDLop8UtaMrjGzNfPyoU7RNLrE3FS4A_Cx1LxVrS8X-4QphLXH58tjilzNTxxiSejNkXA2YQhNKQdA_0mXC18LZKFtjInrwImrZw-FwfccflfrDkK3vdNRo21Hr5di6',
  },
  {
    id: 'sculpted-choker',
    name: 'Sculpted Choker',
    price: 2800,
    collection: 'necklaces',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuACz1k6uHHoS_fGGzLicdry7HVZhKMh17xq2j8xROs4Ac5hzb-T-2cw8BgVpWNZapdLvoeXeaVsmjLwO5u0NV6hC6AMsZPdOEMylBq8L267PXd1FFs4eZUJURnBqz6cePHmcUouuvXEppw6qbMdAu-toUZbJonjC0vaA5AmnJ1utLsaEHKLLbCd9MUv3JbvMHTie8JMRK4qPgRz8pZP9AwMtMJlHQjFVIRR-9iHKB6R0zmYBloN6lx3-a-14RjxrmhUiACASOWZ30Vf',
  },
  {
    id: 'monolith-studs',
    name: 'Monolith Studs',
    price: 850,
    collection: 'earrings',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDxX-0Qz_Z_6E4MfYUQ7Ewog1HDIUQIacFwDUowPbhWwj5DScU7Spa47GCtNuR6KnQ5-U4z_e5ZTKH7Sunv6eET-irMdtOTz3t5TDMt3T7eN_11RDms5JowDvewULdQAv1q99-Uzev2s5ZEjFsAi0x4qG5YxwJ57YZolKMok7lT9CBcTU0L_arAWErtbSEBYEYNl5FLUaTEvk2EXt0HFzgIdSXY1msCLxo2Dqy9iLigM9dyFxvAtdSeIFQUmWhkHG79KD8sqzqF5FyM',
  },
  {
    id: 'aura-solitaire-necklace',
    name: 'Aura Solitaire Diamond Necklace',
    price: 3200,
    collection: 'necklaces',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDd8MHAkg2I0c6QuWgRwAu3sv10CpYf6oHFWc0QbQF1EGfK1Zr9JkMhXlPDiByHQPvhC-wnEST1w3crUpdrP0zJN-j49nV9l2VneYVIBF370dtevJaxOmWr_DGzN89xsfEApSxRi3R2Sa9h7-2i9i1SFQWU5pL7p5HrYlZxjM2CgdCXwPoNli3o6GB8h9280GXhT-bFkKTRGqesrpcA80DoQg9cUyAnKyN_0D8OZy__xFGJb_nvU6oKzVgeP0AOqxDUbWEpNU8lytS_',
    description: 'Meldies Designer Jewelry',
  },
  {
    id: 'celestial-gold-chain',
    name: 'Celestial Gold Chain',
    price: 1250,
    collection: 'necklaces',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBHgN2c5QFXf0VimviXFK0BteTzhgFQNmSW3-ZzLBT2cTUrOwuTyuqeFEBO_E0N7epYZcoBN-IeZ2zLK5EoGamlit-xIjkN82vDvJfOazfo0VlXkpRTuy_uPnzNR0_9W_1CISLRcKTVpddrXgBLYRJUdCze76flgAszkZTR3mvCEZF_Dgik9GtaS9EOYhZSmxHwlrd5joxqXlSTpF7dgiQyja8a3DLSIbsrTWbfREikq8-13XK9M6HKx5biOu7njvwBzR95GlqVOXnp',
    hoverImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDh-O5cqlxRIvM0eR6pbIGjmrezqKr7ROavdj2pz3aqCAH5eNDKaMUqD15qlalZmRKq13fiPHfGEo420pIAm8c-EvzkRzKgHgOBLkxUZIDoRPy-NF1fAXCAp5z0DpSY0sJW_GtD2a2N-MyX14nrYz0HExH5hVwT62ET_nyc6QZQ7uqlrOhRvcAs2fuDNOAUgezt2W-1O-_DPDa2W9dRoR6vIwSnFlEa3CVeBfnJxYmPVjG1yxXD35EQIF-l42SUIDzO5xKezSWQqK4q',
  },
  {
    id: 'midnight-choker',
    name: 'Midnight Choker',
    price: 3400,
    collection: 'necklaces',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDe0vBrZcb1uuHhJBeThUHsQJ_bN-dBuf8yVTq8jGsifBYhklKq2AbI4WL2YqgxdW5m31L5bbBV-He3SrYaFjBMl03o2Xs620Q63uymlRqFfe4eQGT3QlBaxt8a9JHWvKEQgigLFWhrahvRXAR3yKWMVeYu-k2TeiaDdpktxt3afXlSOFxa2C99raASwcF9rGwmucblhRL08TbkEcS5OAJzegT_Ml7jlK4zl5At2CIkre2RxtELMeeDGHUizFaweUiT64SOI-QzbItI',
    hoverImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBpCgolgmzAgdCMtL_djWu5DirRzA0C1zanBr-Ztj6EtVe9la0iyblit7KizAh8uL5OXCpt3vvWl6btY5-78Xz2h0sjvYr82S443VL1B8896rtTOKb4tog5Npk2sekN2L6swfi0voGe35Fqfl9aM_d4oa1XWJzGAqjvhoKyIMoDReDecDbVNh0Arv-l50ZAoCe1a9liv5BHR4Z6Sh9jqKB3gb33AZH0lXKcTZjJnsapODlQfcbGdTWXyisKcCYA0oML1WnAmKD3rYwm',
  },
  {
    id: 'heritage-layered-pendant',
    name: 'Heritage Layered Pendant',
    price: 980,
    collection: 'pendants',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAh9WL2JmSQZRm1iEVSMkQHtHPAuL2J_9erblVKeFzSnCcuP2WQVBCikVEreIzFJ5GbAQ-c1xZxMF6LAcXc7kJ0TA50-sixaRigdKfLWJXS7gDkEcGdfp0HiN6MW9OQg9e8SgIlqdSeI4OIL0vTW3oGO709KkH6-ffJu-yXu4xI-2GcmzJQDxu7qo4jJuBU6PSG9mQ6w2qzI1UmAH9BRxaO7tx6ec31oHE8rC6RWpRQv4AL-R4lkIUETZ7ejVqt-Nf_b0yJSo9HBGJt',
    hoverImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC8Y82jdv0nfBaAoF_9-2Z9EGqxvD0LWsOuc9mnOiIfmFuKh3xj_BzAr-h_YBHyo7B5SNxFrlrU__hTgv5kOp584EdUxz7063JymxtEUh9aIv7yO-tmAqZ3gmzX445xkk8T9k2oaP2TqBFUwb0_DCFAkLxCB6oqvjxaCmLtZUBHgfxYZMLHsdAhnosVum1duIveDr-iHlImtVT6cCVhcgcBfCREnn_WWzhBo3tQISMi-j0ctWFqHPKimpVvlLkHk6s0bmFC1AXwyBy9',
  },
  {
    id: 'ethereal-band',
    name: 'Ethereal Band',
    price: 1800,
    collection: 'ladies-rings',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDNIHXytlSF-JOwpPQ0G9dNkekXrnMZriqgJCd9tYhT0fZcRqN2Xq5tf5Khls13Q4S4d0rxzB6EwkLzVsAjtMofMl7bg0oJgYeEPL2kQQdoepSTfTljgJAJrlUN9Ujn-OCedWFGEnipmzz0QbbTJ6ML6tFX7Rj7nVc1qkWTq98S6bPp9sg2SCVPcUEuOdsyWhpHo9gaVWAfupfj1C2vGBrWGPtop71zNd7xNxsVmMaKU7KdpwhyxBrC74708H7a3OoFEeqbC70jVD4-',
  },
  {
    id: 'velvet-cuff',
    name: 'Velvet Cuff',
    price: 3200,
    collection: 'ladies-bracelet',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuClGLrLfG42KHJT7cx6ePUueo8c8XD2h36ZWGntwAtaMIXbwFQVTMCMC1DAe00fOJ-6PmeYgz6hIeWLkeRBL59NKIMpkD98rvCX5L_QYLMcRv1-i2pqc0yY429CS7qRMryOoXwMAZXP8FSQCV9pCXrGHJ8S3ShFRy0K1PoEZjGp8LhO-fG0LiZ1GRLmxNGpvjCX1xaIQxK5sSFzEP5ioVmnxqMY-gJJeqWXxJqh52YggiI6kbnIsAs7fyxMupu1cIZTuXYMKH0G5fTq',
  },
  {
    id: 'sapphire-aura',
    name: 'Sapphire Aura',
    price: 5600,
    collection: 'ladies-rings',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDaeKu84ZmXUAxXoy7urpSzOv4rjz63jVbALHbaG7DecRRUplGfb08xKbMPL5pApPfkdKry4vwhgTUImpzkxHIjyCUoy5p9Ui7FZ43fa2x39B9MLYROoDYPMFVMXPYR4UnZg25uC1zxCwswXEKKiInCyPzY4j20AO_bn0ESOiu4h1B-RqFXZB4W3QezExX75vBnbIg_B4G0IQGJ9pm02sKjgIPetun-FoHI5FS7l7MmIi5yncd7OXGtLwnB5fFbiBeYivAaPWs5zGVg',
  },
]

export const cartItems = [
  {
    id: 'aurelia-solstice',
    name: 'Aurelia Solstice Pendant',
    variant: '18K Solid Gold / 0.5ct Diamond',
    price: 2450,
    quantity: 1,
    image: images.cartItem1,
  },
  {
    id: 'lumina-studs',
    name: 'Lumina Studs',
    variant: 'Platinum / 1.0ct Round Brilliant',
    price: 4800,
    quantity: 1,
    image: images.cartItem2,
  },
]

export const relatedProducts = [
  { name: 'Aura Diamond Studs', price: 2450, image: images.cartItem2 },
  { name: 'Signature Bangle', price: 1800, image: images.cartItem1 },
  { name: 'Pavé Halo Ring', price: 1200, image: products[0].image },
]

export function formatPrice(amount: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

export function getProduct(id: string) {
  return products.find((p) => p.id === id)
}

export const adminInventory = [
  {
    name: 'ETHEREAL SOLITAIRE',
    detail: '18k White Gold • 2.1ct Diamond',
    sku: 'MLD-RG-001',
    collection: 'LADIES RINGS',
    status: 'IN STOCK' as const,
    price: 8450,
    image: products[0].image,
  },
  {
    name: 'MIDNIGHT SAPPHIRE RING',
    detail: 'Platinum • 1.5ct Sapphire',
    sku: 'MLD-RG-002',
    collection: 'LADIES RINGS',
    status: 'LOW STOCK' as const,
    price: 6200,
    image: products[9].image,
  },
  {
    name: 'CELESTIAL GOLD CHAIN',
    detail: '18k Rose Gold • Pearl Accent',
    sku: 'MLD-NK-001',
    collection: 'NECKLACES',
    status: 'IN STOCK' as const,
    price: 1250,
    image: products[4].image,
  },
  {
    name: 'LUMINA STUDS',
    detail: 'Platinum • 1.0ct Round Brilliant',
    sku: 'MLD-ER-001',
    collection: 'EARRINGS',
    status: 'OUT OF STOCK' as const,
    price: 4800,
    image: images.cartItem2,
  },
]

export const adminOrders = [
  { id: '#MLD-9021', customer: 'Eleanor Fitzwilliam', date: 'Oct 24, 2023', amount: 12400, status: 'DELIVERED' },
  { id: '#MLD-9022', customer: 'Julian Vance', date: 'Oct 25, 2023', amount: 4200, status: 'SHIPPED' },
  { id: '#MLD-9023', customer: 'Sienna Montgomery', date: 'Oct 25, 2023', amount: 28900, status: 'PENDING' },
  { id: '#MLD-9024', customer: 'Arthur Sterling', date: 'Oct 26, 2023', amount: 9500, status: 'PENDING' },
]

export const recentActivity = [
  { icon: 'order', text: "New Order #ORD-4921 for 'Ethereal Pearl Necklace'", time: '2 hours ago', status: 'PROCESSING' },
  { icon: 'inventory', text: 'Inventory Update: Midnight Sapphire Ring (+5 stock)', time: '5 hours ago', status: 'UPDATE' },
  { icon: 'customer', text: 'New Customer Registration: Evelyn Vane', time: '1 day ago', status: 'CUSTOMER' },
  { icon: 'collection', text: "Collection Launch: 'Aura of Dusk'", time: '2 days ago', status: 'LIVE' },
]
