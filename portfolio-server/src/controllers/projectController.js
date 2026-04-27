const Project = require("../models/Project");

const isValidUrl = (value) => /^https?:\/\/.+/i.test(value);

const normalizePayload = (payload) => {
  const techStack = Array.isArray(payload.techStack)
    ? payload.techStack
    : String(payload.techStack || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

  return {
    title: String(payload.title || "").trim(),
    description: String(payload.description || "").trim(),
    techStack,
    githubLink: String(payload.githubLink || "").trim(),
    liveDemoLink: String(payload.liveDemoLink || "").trim(),
    featured: Boolean(payload.featured),
  };
};

const validateProjectPayload = (payload) => {
  if (!payload.title || !payload.description || payload.techStack.length === 0) {
    return "Title, description, and tech stack are required.";
  }

  if (!isValidUrl(payload.githubLink) || !isValidUrl(payload.liveDemoLink)) {
    return "GitHub and live demo links must be valid URLs.";
  }

  return null;
};

exports.getAllProjects = async (_req, res, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    next(error);
  }
};

exports.createProject = async (req, res, next) => {
  try {
    const payload = normalizePayload(req.body);
    const validationMessage = validateProjectPayload(payload);
    if (validationMessage) {
      return res.status(400).json({ message: validationMessage });
    }

    const project = await Project.create(payload);
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
};

exports.updateProject = async (req, res, next) => {
  try {
    const payload = normalizePayload(req.body);
    const validationMessage = validateProjectPayload(payload);
    if (validationMessage) {
      return res.status(400).json({ message: validationMessage });
    }

    const project = await Project.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });

    if (!project) {
      return res.status(404).json({ message: "Project not found." });
    }

    res.json(project);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid project ID." });
    }
    next(error);
  }
};

exports.deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ message: "Project not found." });
    }

    res.json({ message: "Project deleted successfully." });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid project ID." });
    }
    next(error);
  }
};
