// import axios from "axios";

// const headers = {
//   "x-rapidapi-host": import.meta.env.VITE_RAPIDAPI_HOST as string,
//   "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY as string,
// };

// export const searchCompanies = async (query: string) => {
//   try {
//     const response = await axios.get(
//       "https://trustpilot-company-and-reviews-data.p.rapidapi.com/company-search",
//       { headers, params: { query } }
//     );
//     console.log("Company search result:", response.data);
//     return response.data;
//   } catch (error: unknown) {
//     console.error(error);
//     throw error;
//   }
// };

// export const getCompanyReviews = async (companyDomain: string) => {
//   try {
//     const response = await axios.get(
//       "https://trustpilot-company-and-reviews-data.p.rapidapi.com/company-reviews",
//       { headers, params: { company_domain: companyDomain } }
//     );
//     console.log("Company reviews:", response.data);
//     return response.data;
//   } catch (error: unknown) {
//     console.error(error);
//     throw error;
//   }
// };
