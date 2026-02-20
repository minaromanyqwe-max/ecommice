import axios from 'axios';

export const getCategoryById = async (id: string) => {
  const { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/categories/${id}`);
  return data;
};