import Resume from '../models/Resume.js';

// GET /api/resume -> return the saved resume (or create an empty one)
export async function getResume(req, res, next) {
  try {
    let resume = await Resume.findOne();
    if (!resume) {
      resume = await Resume.create({});
    }
    res.json(resume);
  } catch (err) {
    next(err);
  }
}

// POST /api/resume -> save (create or update) the resume
export async function saveResume(req, res, next) {
  try {
    let resume = await Resume.findOne();
    if (!resume) {
      resume = new Resume();
    }

    resume.personal = req.body.personal || resume.personal;
    resume.experience = req.body.experience || [];
    resume.skills = req.body.skills || [];

    await resume.save();
    res.json(resume);
  } catch (err) {
    next(err);
  }
}
