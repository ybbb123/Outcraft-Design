export function skillReads(events, installed) {
  const observed = new Set();
  for (const { type, item } of events) {
    if (type !== "item.completed" || item?.type !== "command_execution" || item.exit_code !== 0) continue;
    const command = item.command;
    const directReader = /\b(?:cat|sed|head|tail|nl|readFileSync|read_text)\b/.test(command);
    const contentSearch = /\brg\b/.test(command) && !/\brg\s+--files\b/.test(command);
    if (!directReader && !contentSearch) continue;
    for (const { name } of installed) {
      const path = new RegExp(`(?:/|\\b)${name}/((?:[a-z0-9.-]+/)*(?:[a-z0-9.-]+|\\{[a-z0-9.,-]+\\})\\.md)\\b`, "gi");
      for (const [ , relative ] of command.matchAll(path)) {
        const braces = relative.match(/\{([a-z0-9.,-]+)\}/i);
        const files = braces ? braces[1].split(",").map(file => relative.replace(braces[0], file)) : [relative];
        for (const file of files) observed.add(name + "/" + file);
      }
    }
  }
  return [...observed].sort();
}
