const Profile = require("../models/Profile");

// Create Profile

const createProfile = async (
  req,
  res
) => {

  try {

    const profile =
      await Profile.create(
        req.body
      );

    res.status(201).json(
      profile
    );

  } catch (error) {

    res.status(500).json({
      message:
      error.message
    });

  }

};

// Get Profile

const getProfile = async (
  req,
  res
) => {

  try {

    const profile =
      await Profile.findOne({
        userId:
        req.params.userId
      });

    res.json(profile);

  } catch (error) {

    res.status(500).json({
      message:
      error.message
    });

  }

};

// Update Profile

const updateProfile = async (
  req,
  res
) => {

  try {

    const profile =
      await Profile.findOneAndUpdate(
        {
          userId:
          req.params.userId
        },
        req.body,
        {
          new: true
        }
      );

    res.json(profile);

  } catch (error) {

    res.status(500).json({
      message:
      error.message
    });

  }

};

module.exports = {
  createProfile,
  getProfile,
  updateProfile
};