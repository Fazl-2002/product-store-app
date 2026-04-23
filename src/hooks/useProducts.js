import { useQuery } from "@tanstack/react-query";

const API_URL = "https://fakestoreapi.com/products";

// تابع تغییر قیمت بر اساس دسته‌بندی
function adjustPrice(product) {
  const originalPrice = product.price;
  const category = product.category.toLowerCase();
  
  let newPrice = originalPrice;
  
  // لباس‌ها: حداقل 1000 افغانی
  if (category.includes("clothing")) {
    if (originalPrice < 1000) {
      // ضریب برای رسیدن به محدوده 1000-5000
      newPrice = originalPrice * 45 + 1000;
    }
  }
  // لوازم برقی: حداقل 10000 افغانی
  else if (category === "electronics") {
    if (originalPrice < 10000) {
      // ضریب برای رسیدن به محدوده 10000-50000
      newPrice = originalPrice * 120 + 10000;
    }
  }
  // جواهرات: حداقل 15000 افغانی
  else if (category.includes("jewelery")) {
    if (originalPrice < 15000) {
      // ضریب برای رسیدن به محدوده 15000-100000
      newPrice = originalPrice * 150 + 15000;
    }
  }
  
  return {
    ...product,
    price: parseFloat(newPrice.toFixed(2))
  };
}

export function useProducts() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      const products = await response.json();
      // تغییر قیمت‌ها بر اساس دسته‌بندی
      return products.map(adjustPrice);
    },
    staleTime: 1000 * 60 * 5,
  });

  return { 
    products: data || [], 
    isLoading, 
    error 
  };
}