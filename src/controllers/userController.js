const prisma = require('../utils/prismaClient');
const { success, error } = require('../utils/response');

module.exports = {
  create: async (req, res) => {
    try {
      const { name, email } = req.body;
      const u = await prisma.user.create({ data: { name, email } });
      return success(res, u, 'User created');
    } catch (err) {
      return error(res, err);
    }
  },

  list: async (req, res) => {
    try {
      const users = await prisma.user.findMany({ include: { posts: true } });
      return success(res, users);
    } catch (err) {
      return error(res, err);
    }
  },

  get: async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const u = await prisma.user.findUnique({ where: { id }, include: { posts: true } });
      if (!u) return res.status(404).json({ message: 'User not found' });
      return success(res, u);
    } catch (err) {
      return error(res, err);
    }
  },

  update: async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { name, email } = req.body;
      const u = await prisma.user.update({ where: { id }, data: { name, email } });
      return success(res, u, 'User updated');
    } catch (err) {
      return error(res, err);
    }
  },

  delete: async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      // cascade delete posts first (optional)
      await prisma.post.deleteMany({ where: { userId: id } });
      await prisma.user.delete({ where: { id } });
      return success(res, null, 'User deleted');
    } catch (err) {
      return error(res, err);
    }
  }
};
