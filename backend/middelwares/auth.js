// authenticate user whenever user add,update ,place order cart data
// this middelware converts the user's token into user's id
import jwt from "jsonwebtoken";

export const authUser = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.json({ success: false, message: "Not Authorized. Login Again" });
  }

  const token = authHeader.split(" ")[1]; // extract token after "Bearer "

  try {
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: token_decode.id }; // attach to req.user
    next();
  } catch (error) {
    console.log("Token verification failed:", error.message);
    res.json({ success: false, message: error.message });
  }
};
