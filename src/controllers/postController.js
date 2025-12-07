const prisma = require('../utils/prismaClient');
const { success, error } = require('../utils/response');
const fs = require('fs');
const path = require('path');

const uploadsDir = path.join(__dirname, '../../uploads');

module.exports = {
  create: async (req, res) => {
    try {
      const { title, content, userId } = req.body;
      const image = req.file ? req.file.filename : null;
      const post = await prisma.post.create({
        data: {
          title,
          content,
          image,
          userId: parseInt(userId)
        }
      });
      return success(res, post, 'Post created');
    } catch (err) {
      return error(res, err);
    }
  },

  list: async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const skip = (page - 1) * limit;
      const posts = await prisma.post.findMany({
        skip,
        take: limit,
        include: { user: true },
        orderBy: { createdAt: 'desc' }
      });
      return success(res, posts);
    } catch (err) {
      return error(res, err);
    }
  },

  get: async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const post = await prisma.post.findUnique({ where: { id }, include: { user: true } });
      if (!post) return res.status(404).json({ message: 'Post not found' });
      return success(res, post);
    } catch (err) {
      return error(res, err);
    }
  },

  update: async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { title, content, userId } = req.body;
      const existing = await prisma.post.findUnique({ where: { id } });
      if (!existing) return res.status(404).json({ message: 'Post not found' });

      // if new file uploaded, remove old
      let image = existing.image;
      if (req.file) {
        if (existing.image) {
          const oldPath = path.join(uploadsDir, existing.image);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        image = req.file.filename;
      }

      const updated = await prisma.post.update({
        where: { id },
        data: {
          title,
          content,
          image,
          userId: userId ? parseInt(userId) : existing.userId
        }
      });
      return success(res, updated, 'Post updated');
    } catch (err) {
      return error(res, err);
    }
  },

  delete: async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const existing = await prisma.post.findUnique({ where: { id } });
      if (!existing) return res.status(404).json({ message: 'Post not found' });

      if (existing.image) {
        const p = path.join(uploadsDir, existing.image);
        if (fs.existsSync(p)) fs.unlinkSync(p);
      }

      await prisma.post.delete({ where: { id } });
      return success(res, null, 'Post deleted');
    } catch (err) {
      return error(res, err);
    }
  }
};
