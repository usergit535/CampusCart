import Boom from "boom";
import User from "../../models/user.js";
import bcrypt from "bcrypt";

const ForgotPassword = async (req, res, next) => {
  const { alternateEmail, newPassword } = req.body;

  try {
    if (!alternateEmail || !newPassword) {
      throw Boom.badRequest("Alternate email and new password required");
    }

    const user = await User.findOne({ alternateEmail });

    if (!user) {
      throw Boom.notFound("No account found with this alternate email");
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({ message: "Password updated successfully" });
  } catch (e) {
    next(e);
  }
};

export default ForgotPassword;