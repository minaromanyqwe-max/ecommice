import axios from 'axios';

export const getAllCategories = async () => {
  const { data } = await axios.get('https://ecommerce.routemisr.com/api/v1/categories');
  return data;
};