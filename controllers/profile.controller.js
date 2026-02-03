import Profile from "../models/Profile.js";

// @desc    Create a new Profile
// @route   POST /api/profiles
// Body mein 'user' ID zaroor bhejni hogi (agar middleware use nahi kar rahe)
export const createProfile = async (req, res) => {
  try {
    const user = req.user.id; // Get user ID from token
    const {
      location,
      experience,
      preferredRole,
      expectedSalary,
      education,
      skills,
      languages,
      internships,
      projects,
      profileSummary,
      resume,
    } = req.body;

    // Check: User ka profile pehle se exist toh nahi kar raha?
    const profileExists = await Profile.findOne({ user });
    if (profileExists) {
      return res.status(400).json({ message: "User already has a profile" });
    }

    const newProfile = new Profile({
      user,
      location,
      experience,
      preferredRole,
      expectedSalary,
      education, // Object rahega
      skills,
      languages,
      internships, // Array rahega
      projects,   // Array rahega
      profileSummary,
      resume,
    });

    const savedProfile = await newProfile.save();
    res.status(201).json(savedProfile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get Profile by ID
// @route   GET /api/profiles/:id
// @desc    Get Profile by ID or Current User
// @route   GET /api/profiles/:id
// @desc    Get Profile by ID or User ID (Smart Lookup)
// @route   GET /api/profiles/:id
export const getProfile = async (req, res) => {
  try {
    let profile;
    const isMe = req.params.id === 'me';

    if (isMe) {
      profile = await Profile.findOne({ user: req.user.id }).populate("user", "name email");
    } else {
      // First try to find by Profile ID
      try {
        profile = await Profile.findById(req.params.id).populate("user", "name email");
      } catch (err) {
        // If INVALID_ID (CastError), it might be a User ID or just invalid.
        // We will fallback to findOne({ user: id })
        profile = null;
      }

      // If not found by Profile ID, try finding by User ID
      if (!profile) {
        profile = await Profile.findOne({ user: req.params.id }).populate("user", "name email");
      }
    }

    if (!profile) {
      // If we still can't find a profile, checking if a User exists with this ID so we can return basic info
      if (!isMe) {
        const User = (await import("../models/User.js")).default;
        try {
          const user = await User.findById(req.params.id).select("-password");
          if (user) {
            // Return a "partial" profile with just user info if the actual profile doc doesn't exist
            return res.status(200).json({
              user: user,
              profileSummary: "This candidate has not completed their profile yet.",
              skills: [],
              education: {},
              experience: "Not specificed"
            });
          }
        } catch (e) {
          // Ignore
        }
      }
      return res.status(404).json({ message: "Profile not found" });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update Profile
// @route   PUT /api/profiles/:id
export const updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    // Fields ko update karein
    const {
      location,
      experience,
      preferredRole,
      expectedSalary,
      education,
      skills,
      languages,
      internships,
      projects,
      profileSummary,
      resume,
    } = req.body;

    // Direct update agar value hai nahi to purani rahne do
    if (location) profile.location = location;
    if (experience) profile.experience = experience;
    if (preferredRole) profile.preferredRole = preferredRole;
    if (expectedSalary) profile.expectedSalary = expectedSalary;
    if (education) profile.education = education;
    if (skills) profile.skills = skills;
    if (languages) profile.languages = languages;
    if (internships) profile.internships = internships;
    if (projects) profile.projects = projects;
    if (profileSummary) profile.profileSummary = profileSummary;
    if (resume) profile.resume = resume;

    const updatedProfile = await profile.save();
    res.status(200).json(updatedProfile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete Profile
// @route   DELETE /api/profiles/:id
export const deleteProfile = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    await Profile.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Profile deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};