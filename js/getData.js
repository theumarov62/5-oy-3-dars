const base_url = "https://jsonbek.uz/api/posts?style=";

const categoryUrl = "comedy";

const getData = async function () {
  try {
    const response = await fetch(base_url + categoryUrl);
    if (!response.ok) {
      throw new Error(`Xatolik bor brodar aziz: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    return error.message;
  }
};

export default getData;
