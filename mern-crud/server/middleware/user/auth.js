import jwt from "jsonwebtoken";

export const auth = async (req, res, next) => {
  try {
    let token = req.headers.authorization;
    if (token) {
      token = token.split(" ")[1];
      let decode = jwt.verify(token, process.env.SECRET);
      req.userId = decode?.id;
    }
    if (!req.userId) {
      res.status(401).json({ message: "Unauthenticated" });
    }
    next();
  } catch (error) {
    res.status(401).json({ message: "Unauthenticated" });
  }
};
