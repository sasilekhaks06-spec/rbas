
const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    // Check whether user is logged in
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
        data: {}
      });
    }

    // Check user's role
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied. Insufficient permissions",
        data: {}
      });
    }

    next();
  };
};

module.exports = roleMiddleware;
