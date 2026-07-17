"use server"
const fetchParam = async (id) => {
  let response = await fetch(`http://localhost:3001/products/${id}`);
  if (!response.ok) {
    return null;
  }
  return response.json();
};

export default fetchParam;
