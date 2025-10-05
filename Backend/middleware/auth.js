import jwt from "jsonwebtoken";

const authUser = async (req, res, next) => {
  const { token } = req.headers;
  console.log("Middleware token:", token);

  if (!token) return res.json({ success: false, message: "No token sent" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded token in middleware:", decoded);

    req.body.userId = decoded.id; // ✅ attach id
    next();
  } catch (err) {
    console.log("JWT verify error:", err.message);
    res.json({ success: false, message: err.message });
  }
};
export default authUser;
