"use server";
const fetchProduct = async () => {
  
  let response = await fetch("http://localhost:3001/products", {
    method: "GET",
    next: {
      revalidate: 30,
    },
  });
  if (response?.status === 200) {
    const data = await response.json();
    return data;
  } else {
    throw new Error(response.status);
  }
};

export default fetchProduct;
