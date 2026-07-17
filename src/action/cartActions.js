"use server";

const addToCart = async (product) => {
  let response = await fetch(`http://localhost:3001/userCart/${product.id}`, {
    cache: "no-store",
  });

  let cartItems = await response.json();

  if (response.status === 404) {
    const postRes = await fetch("http://localhost:3001/userCart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: product.id,
        title: product.title,
        image: product.image,
        price: product.price,
        count: 1,
      }),
    });

    if (!postRes.ok) {
      throw new Error("Failed to add product to cart");
    }
  } else if (!response.ok) {
    throw new Error("Failed to fetch cart");
  } else {
    const patchRes = await fetch(
      `http://localhost:3001/userCart/${product.id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          count: cartItems.count + 1,
        }),
      },
    );

    if (!patchRes.ok) {
      throw new Error("Failed to update cart item");
    }
  }
};

const removeProductAction = async (id) => {
  let response = await fetch(`http://localhost:3001/userCart/${id}`, {
    cache: "no-store",
  });

  let cartItem = await response.json();

  if (!response.ok) {
    throw new Error("Failed to fetch cart item");
  }

  if (cartItem.count > 1) {
    const patchRes = await fetch(`http://localhost:3001/userCart/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        count: cartItem.count - 1,
      }),
    });

    if (!patchRes.ok) {
      throw new Error("Failed to update cart item");
    }
  } else {
    const delRes = await fetch(`http://localhost:3001/userCart/${id}`, {
      method: "DELETE",
    });

    if (!delRes.ok) {
      throw new Error("Failed to delete cart item");
    }
  }
};

const removeAllAction = async () => {
  const delRes = await fetch(`http://localhost:3001/userCart`);
  const cartItems = await delRes.json();

  if (!delRes.ok) {
    throw new Error("Failed to fetch cart item");
  }

  for (const item of cartItems) {
    await fetch(`http://localhost:3001/userCart/${item.id}`, {
      method: "DELETE",
    });
  }
};

export { addToCart, removeProductAction, removeAllAction };
