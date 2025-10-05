import { callExternalApi } from "./external-api.service";
const apiServerUrl = import.meta.env.VITE_API_SERVER_URL;

export const getProductsResource = async () => {
  const config = {
    url: `${apiServerUrl}/products`,
    method: "GET",
    headers: {
      "content-type": "application/json",
    },
  };

  const { data, error } = await callExternalApi({ config });

  return {
    data: data || null,
    error,
  };
};

export const getProductById = async (productId) => {
  const config = {
    url: `${apiServerUrl}/products?${productId}`,
    method: "GET",
    headers: {
      "content-type": "application/json",
    },
  };

  const { data, error } = await callExternalApi({ config });

  return { data: Array.isArray(data) ? data[0] : null, error };
};

export const postProductResource = async (accessToken, productData) => {
  const config = {
    url: `${apiServerUrl}/product`,
    method: "POST",
    headers: {
      "content-type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    data: productData,
  };

  const { data, error } = await callExternalApi({ config });

  return {
    data: data || null,
    error,
  };
};

export const putProductResource = async (accessToken, productId, updatedProduct) => {
  const config = {
    url: `${apiServerUrl}/product/${productId}`, 
    method: "PUT",
    headers: {
      "content-type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    data: updatedProduct, 
  };

  const { data, error } = await callExternalApi({ config });

  return {
    data: data || null,
    error,
  };
};


export const deleteProductData = async (accessToken, productId) => {
  const config = {
    url: `${apiServerUrl}/product/${productId}`,  
    method: "DELETE",
    headers: {
      "content-type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    data: {
      id: [productId], 
    },
  };

  const { data, error } = await callExternalApi({ config });

  return {
    data: data || null,
    error,
  };
};


