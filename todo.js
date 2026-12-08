const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function cleanTitle(text) {
  const title = (text || '').trim();
  if (!title) fail('Tên việc không được rỗng.');
  return title;
}

const [command, ...args] = process.argv.slice(2);

if (command === 'add') {
  const title = cleanTitle(args.join(' '));
  const data = load();
  const task = { id: data.nextId, title, done: false };
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  console.log(`Đã thêm #${task.id}: ${task.title}`);
} else if (command === 'list') {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
  } else {
    const lines = [...data.tasks]
      .sort((a, b) => a.id - b.id)
      .map(t => `#${t.id} [${t.done ? 'x' : ' '}] ${t.title}`);
    console.log(lines.join('\n'));
  }
} else if (command === 'done') {
  const data = load();
  const task = data.tasks.find(t => t.id === Number(args[0]));
  if (!task) fail(`Không có việc #${args[0]}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
} else if (command === 'rename') {
  const data = load();
  const task = data.tasks.find(t => t.id === Number(args[0]));
  if (!task) fail(`Không có việc #${args[0]}.`);
  task.title = cleanTitle(args.slice(1).join(' '));
  save(data);
  console.log(`Đã đổi tên #${task.id}: ${task.title}`);
} else {
  fail('Cách dùng: node todo.js add "<tên việc>" | list | done <số> | rename <số> "<tên mới>"');
}
