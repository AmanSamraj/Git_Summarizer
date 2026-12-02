
export function notFoundHandler(req, res) {
  return res.status(404).json({
    success: false,
    message: "API route not found.",
  });
}

export function errorHandler(error, req, res, next) {
  console.error("Backend error:", error.message);

  let statusCode = 500;

  const message = error.message || "Something went wrong.";

  if (
    message.includes("required") ||
    message.includes("valid") ||
    message.includes("Only GitHub") ||
    message.includes("missing") ||
    message.includes("maximum")
  ) {
    statusCode = 400;
  } else if (message.includes("not found")) {
    statusCode = 404;
  } else if (message.includes("rate limit")) {
    statusCode = 429;
  } else if (
    message.includes("Gemini API error") ||
    message.includes("Gemini API key") ||
    message.includes("Gemini returned") ||
    message.includes("Gemini could not")
  ) {
    statusCode = 502;
  } else if (message.includes("CORS")) {
    statusCode = 403;
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
}
