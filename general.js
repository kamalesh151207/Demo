const axios = require("axios");

const BASE_URL = "http://localhost:5000";

// Get all books
const getAllBooks = async () => {
    const res = await axios.get(`${BASE_URL}/books`);
    return res.data;
};

// Get book by ISBN
const getBookByISBN = async (isbn) => {
    const res = await axios.get(`${BASE_URL}/books/isbn/${isbn}`);
    return res.data;
};

// Get books by author
const getBooksByAuthor = async (author) => {
    const res = await axios.get(`${BASE_URL}/books/author/${author}`);
    return res.data;
};

// Get books by title
const getBooksByTitle = async (title) => {
    const res = await axios.get(`${BASE_URL}/books/title/${title}`);
    return res.data;
};

module.exports = {
    getAllBooks,
    getBookByISBN,
    getBooksByAuthor,
    getBooksByTitle
};
