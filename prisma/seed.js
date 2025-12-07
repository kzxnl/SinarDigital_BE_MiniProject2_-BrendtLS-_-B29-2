const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // create 5 users
  const users = [];
  for (let i = 1; i <= 5; i++) {
    const u = await prisma.user.create({
      data: {
        name: `User ${i}`,
        email: `user${i}@example.com`
      }
    });
    users.push(u);
  }

  // create 20 posts distributed among users
  const titles = [
    'First post', 'Hello world', 'Prisma & Node', 'File upload example',
    'Sample post', 'Notes on backend', 'Testing posts', 'Lorem ipsum',
    'Another post', 'More content', 'Post 11', 'Post 12', 'Post 13',
    'Post 14', 'Post 15', 'Post 16', 'Post 17', 'Post 18', 'Post 19', 'Post 20'
  ];

  for (let i = 0; i < 20; i++) {
    const user = users[i % users.length];
    await prisma.post.create({
      data: {
        title: titles[i] || `Auto post ${i+1}`,
        content: `This is dummy content for post #${i+1}`,
        image: null,
        userId: user.id
      }
    });
  }

  console.log('Seeding finished.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
