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

function isRealDate(text) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text || '');
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === mo - 1 && date.getUTCDate() === d;
}

function parseId(text) {
  if (!/^\d+$/.test(text || '')) fail(`Số việc không hợp lệ: "${text || ''}".`);
  return Number(text);
}

function findTask(data, idText) {
  const task = data.tasks.find(t => t.id === parseId(idText));
  if (!task) fail(`Không có việc #${idText}.`);
  return task;
}

const [command, ...args] = process.argv.slice(2);

if (command === 'add') {
  const words = [...args];
  let due = null;
  const at = words.indexOf('--due');
  if (at !== -1) {
    due = words[at + 1];
    if (due === undefined) fail('Thiếu ngày sau --due (dạng YYYY-MM-DD).');
    if (!isRealDate(due)) fail(`Ngày hạn không hợp lệ: "${due}".`);
    words.splice(at, 2);
  }
  const title = cleanTitle(words.join(' '));
  const data = load();
  const task = { id: data.nextId, title, done: false, due };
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
      .map(t => `#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${t.due ? ` (hạn ${t.due})` : ''}`);
    console.log(lines.join('\n'));
  }
} else if (command === 'done') {
  const data = load();
  const task = findTask(data, args[0]);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
} else if (command === 'rename') {
  const data = load();
  const task = findTask(data, args[0]);
  task.title = cleanTitle(args.slice(1).join(' '));
  save(data);
  console.log(`Đã đổi tên #${task.id}: ${task.title}`);
} else if (command === 'delete') {
  const data = load();
  const task = findTask(data, args[0]);
  const index = data.tasks.indexOf(task);
  data.tasks.splice(index, 1);
  save(data);
  console.log(`Đã xóa #${task.id}: ${task.title}`);
} else {
  fail('Cách dùng: node todo.js add "<tên việc>" | list | done <số> | rename <số> "<tên mới>" | delete <số>');
}
