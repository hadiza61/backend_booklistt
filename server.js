const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// In-memory book data
let books = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    rating: 4.5,
    reviews: [
      { id: 1, name: "Alice", rating: 5, comment: "A masterpiece!" }
    ]
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    rating: 4.8,
    reviews: []
  }
];

// Get all books
app.get("/books", (req, res) => {
  res.json(books);
});

// Get single book by ID
app.get("/books/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  res.json(book);
});

// Add a new review
app.post("/books/:id/reviews", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  const newReview = {
    id: Date.now(),
    name: req.body.name,
    rating: req.body.rating,
    comment: req.body.comment
  };

  book.reviews.push(newReview);
  res.status(201).json(newReview);
});

// Edit a review
app.put("/books/:id/reviews/:reviewId", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  const review = book.reviews.find(r => r.id == req.params.reviewId);
  if (!review) return res.status(404).json({ message: "Review not found" });

  review.name = req.body.name || review.name;
  review.rating = req.body.rating || review.rating;
  review.comment = req.body.comment || review.comment;

  res.json(review);
});

// Delete a review
app.delete("/books/:id/reviews/:reviewId", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  book.reviews = book.reviews.filter(r => r.id != req.params.reviewId);
  res.json({ message: "Review deleted" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

