export const banners = [
  { id: 'b1', title: 'Diwali Mega Sale', subtitle: 'Up to 60% OFF', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop' },
  { id: 'b2', title: 'New Arrivals', subtitle: 'Trendy & Fresh', image: 'https://media.geeksforgeeks.org/wp-content/uploads/20240429125422/what-is-banner-copy.webp' },
  { id: 'b3', title: 'Minimal Lifestyle', subtitle: 'Essentials You Love', image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1600&auto=format&fit=crop' },
];

export const categories = [
  { id: 'c1', title: 'Fashion', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUiouePCraCKCJzNAXB7H25Oe5eZqKzMOSYQ&s' },
  { id: 'c2', title: 'Gadgets', image: 'https://cdn-icons-png.flaticon.com/512/8015/8015816.png' },
  { id: 'c3', title: 'Home', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9SAv68aEQitljvxjkWIMwL2M--eLo1pj14OS0DyfD5nmvHQQW8HrOlpEJP74rwYjla_M&usqp=CAU' },
  { id: 'c4', title: 'Beauty', image: 'https://cdn-icons-png.flaticon.com/512/17448/17448065.png' },
  { id: 'c5', title: 'Sports', image: 'https://cdn-icons-png.flaticon.com/512/2944/2944459.png' },
  { id: 'c6', title: 'Toys', image: 'https://cdn-icons-png.freepik.com/256/1335/1335494.png?semt=ais_white_label' },
];

export const featuredProducts = Array.from({ length: 8 }).map((_, i) => ({
  id: `fp${i+1}`,
  title: `Featured ${i+1}`,
  price: 999 + i * 50,
  rating: 4 + (i % 2 ? 0.5 : 0),
  image: `https://picsum.photos/seed/feat${i+1}/600/600`,
}));

export const gridProducts = Array.from({ length: 12 }).map((_, i) => ({
  id: `gp${i+1}`,
  title: `Grid ${i+1}`,
  price: 799 + i * 15,
  image: `https://picsum.photos/seed/grid${i+1}/600/600`,
}));
