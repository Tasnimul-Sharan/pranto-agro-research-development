export const preOrderProducts = [
  { id: "lettuce", name: "Lettuce", bookingName: "Lettuce", image: "/products/lettuce.jpeg" },
  { id: "tomato", name: "Tomato", bookingName: "Tomatoes", image: "/products/tomato.jpeg" },
  { id: "cucumber", name: "Cucumber", bookingName: "Cucumber", image: "/products/cucumber.jpg" },
];

export function preOrderLink(product) {
  return { pathname: "/book-now", query: { product: product.id }, hash: "booking-form" };
}

export function getPreOrderProduct(id) {
  return preOrderProducts.find((product) => product.id === id);
}
