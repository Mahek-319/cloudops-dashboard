const express = require('express');
const { z } = require('zod');
const pool = require('../db');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

const projectSchema = z.object({
  name: z.string().trim().min(3).max(60),
  description: z.string().trim().max(500).optional().default(''),
  awsRegion: z.enum([
    'ap-south-1',
    'ap-south-2',
    'us-east-1',
    'us-west-2',
    'eu-west-1'
  ]),
  githubRepoUrl: z.union([
    z.string().trim().url().max(500).regex(
      /^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/
    ),
    z.literal('')
  ]).optional().default('')
});

// GET: Fetch the logged-in user's project
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, user_id, name, description,
              aws_region, github_repo_url, created_at
       FROM projects
       WHERE user_id = $1
       LIMIT 1`,
      [req.user.userId]
    );

    return res.status(200).json({
      project: result.rows[0] || null
    });
  } catch (error) {
    console.error('Project retrieval error:', error.message);

    return res.status(500).json({
      error: 'Unable to retrieve project.'
    });
  }
});

// POST: Create a project
router.post('/', authenticateToken, async (req, res) => {
  try {
    const validation = projectSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        error: 'Invalid project details.',
        details: validation.error.issues.map(issue => ({
          field: issue.path.join('.'),
          message: issue.message
        }))
      });
    }

    const existingProject = await pool.query(
      'SELECT id FROM projects WHERE user_id = $1 LIMIT 1',
      [req.user.userId]
    );

    if (existingProject.rowCount > 0) {
      return res.status(409).json({
        error: 'You already have a project. Only one project is allowed per account.'
      });
    }

    const { name, description, awsRegion, githubRepoUrl } =
      validation.data;

    const result = await pool.query(
      `INSERT INTO projects
        (user_id, name, description, aws_region, github_repo_url)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, user_id, name, description,
                 aws_region, github_repo_url, created_at`,
      [
        req.user.userId,
        name,
        description,
        awsRegion,
        githubRepoUrl || null
      ]
    );

    return res.status(201).json({
      message: 'Project created successfully.',
      project: result.rows[0]
    });
  } catch (error) {
    console.error('Project creation error:', error.message);

    return res.status(500).json({
      error: 'Unable to create project.'
    });
  }
});

module.exports = router;
