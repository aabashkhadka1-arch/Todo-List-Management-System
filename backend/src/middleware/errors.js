export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  console.error(err);
  if (err.code === 11000) return res.status(409).json({ message: "An account with this email already exists." });
  if (err.name === "ValidationError") return res.status(400).json({ message: "Please check the submitted information." });
  if (err.name === "CastError") return res.status(400).json({ message: "The supplied ID or value is invalid." });
  res.status(err.status || 500).json({ message: err.message || "An unexpected server error occurred." });
}
