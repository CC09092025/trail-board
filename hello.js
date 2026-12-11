const title = process.argv[2] || "Clear fallen birch";

console.log(`Task title: ${title}`);
console.log(`Node version: ${process.version}`);
console.log(`Character count: ${title.length}`);
console.log(`80 characters or fewer: ${title.length <= 80}`);
