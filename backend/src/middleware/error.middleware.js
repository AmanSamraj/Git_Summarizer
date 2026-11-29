
export function notFoundHandler(req, res) {
  return res.status(404).json({
    success: false,
    message: "API route not found.",
  });
}

export function errorHandler(error, req, res, next) {
  console.error("Backend error:", error.message);

  let statusCode = 500;

  if (
    error.message.includes("required") ||
    error.message.includes("valid") ||
    error.message.includes("Only GitHub") ||
    error.message.includes("missing")
  ) {
    statusCode = 400;
  } else if (error.message.includes("not found")) {
    statusCode = 404;
  } else if (error.message.includes("rate limit")) {
    statusCode = 429;
  } else if (error.message.includes("GitHub")) {
    statusCode = 502;
  }

  return res.status(statusCode).json({
    success: false,
    message: error.message || "Something went wrong on the server.",
  });
}
