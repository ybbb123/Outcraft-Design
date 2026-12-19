function readOperands(command) {
  // Codex records shell commands as /bin/<shell> -lc '...'. Accept direct
  // readers in simple command segments and leave indirect reads unobserved.
  const shell = command.match(/^\S+\s+-[a-z]*c\s+(['"])([\s\S]*)\1$/);
  const source = shell ? shell[2] : command;
  if (/[\\\n\r`$<>]/.test(source)) return [];
  const tokens = source.match(/"[^"]*"|'[^']*'|&&|\|\||[;|&]|[^\s"';&|]+/g) ?? [];
  const operands = [];
  let segment = [];
  for (const token of [...tokens, ";"]) {
    if (!/^(?:&&|\|\||[;|&])$/.test(token)) {
      segment.push(token.replace(/^(['"])(.*)\1$/, "$2"));
      continue;
    }
    const [reader, ...args] = segment;
    if (reader && /^(?:cat|head|tail|nl)$/.test(reader.split("/").at(-1))) {
      operands.push(...args);
    } else if (reader && /^sed$/.test(reader.split("/").at(-1)) &&
        args.length === 3 && args[0] === "-n" && /^\d+(?:,\d+)?p$/.test(args[1])) {
      operands.push(args[2]);
    }
    segment = [];
  }
  return operands;
}

export function skillReads(events, installed, workspace) {
  const observed = new Set();
  for (const { type, item } of events) {
    if (type !== "item.completed" || item?.type !== "command_execution" ||
        item.exit_code !== 0 || !item.aggregated_output?.trim()) continue;
    for (const operand of readOperands(item.command)) {
      const local = workspace && operand.startsWith(workspace + "/")
        ? operand.slice(workspace.length + 1)
        : operand.replace(/^\.\//, "");
      const match = local.match(/^\.agents\/skills\/([a-z0-9-]+)\/((?:[a-z0-9.-]+\/)*(?:[a-z0-9.-]+|\{[a-z0-9.,-]+\})\.md)$/i);
      if (!match || !installed.some(skill => skill.name === match[1])) continue;
      const [, name, relative] = match;
      if (relative.split("/").includes("..")) continue;
      const braces = relative.match(/\{([a-z0-9.,-]+)\}/i);
      const files = braces ? braces[1].split(",").map(file => relative.replace(braces[0], file)) : [relative];
      for (const file of files) observed.add(name + "/" + file);
    }
  }
  return [...observed].sort();
}
