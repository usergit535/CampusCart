import Boom from "boom";
import User from "../../models/user.js";

const UpdateProfile = async (req, res, next) => {
  const { user_id } = req.payload;
  const {
    name,
    phone,
    hostel,
    university,
    alternateEmail
  } = req.body;

  try {
    const user = await User.findByIdAndUpdate(
      user_id,
      {
        name,
        phone,
        hostel,
        university,
        alternateEmail
      },
      { new: true }
    ).select("-password -__v");

    if (!user) {
      throw Boom.notFound("User not found");
    }

    res.json(user);
  } catch (e) {
    next(e);
  }
};

export default UpdateProfile;