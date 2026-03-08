import userModel from "../Models/userModel.js";
import jwt from "jsonwebtoken";

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export const linkedinCallback = async (req, res) => {
  try {
    const { code } = req.query;

    // 1. Get access token
    const accessToken = await getAccessToken(code);

    // 2. Get user info
    const userInfo = await getUserData(accessToken.access_token);

    if (!userInfo) {
      return res
        .status(500)
        .json({ success: false, error: "Failed to get user info" });
    }

    // 3. Find or create user
    let user = await userModel.findOne({ email: userInfo.email });

    if (!user) {
      user = await userModel.create({
        name: userInfo.name,
        email: userInfo.email,
        password: null,
        linkedinId: userInfo.sub,
        profilePicture: userInfo.picture,
      });
    } else if (!user.linkedinId) {
      user.linkedinId = userInfo.sub;
      await user.save();
    }

    // 4. Issue JWT with user._id ✅
    const token = generateToken(user._id);

    // 5. Redirect to frontend — localStorage is set there, not here ✅
    res.redirect(`http://localhost:5173?token=${token}`);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

const getAccessToken = async (code) => {
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code: code,
    client_id: process.env.LINKEDIN_CLIENT_ID,
    client_secret: process.env.LINKEDIN_CLIENT_SECRET,
    redirect_uri: "http://localhost:4000/api/linkedin/callback",
  });

  const response = await fetch(
    "https://www.linkedin.com/oauth/v2/accessToken",
    {
      method: "post",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    },
  );
  if (!response.ok) {
    const errorBody = await response.json();
    console.error("LinkedIn token error:", errorBody);
    throw new Error(errorBody.error_description || response.statusText);
  }
  const accessToken = await response.json();
  return accessToken;
};

const getUserData = async (accessToken) => {
  try {
    const response = await fetch("https://api.linkedin.com/v2/userinfo", {
      method: "get",
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!response.ok) {
      const errorBody = await response.json();
      console.error("LinkedIn token error:", errorBody);
      throw new Error(errorBody.error_description || response.statusText);
    }
    const userInfo = await response.json();
    return userInfo;
  } catch (error) {
    console.log(error);
  }
};
