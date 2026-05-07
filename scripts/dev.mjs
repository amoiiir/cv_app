import { spawn } from "node:child_process";

const commands = [
  "corepack pnpm --dir apps/backend dev",
  "corepack pnpm --dir apps/frontend dev",
];

function spawnCommand(commandLine) {
  if (process.platform === "win32") {
    return spawn("cmd.exe", ["/d", "/s", "/c", commandLine], {
      stdio: "inherit",
      shell: false,
    });
  }

  const [command, ...args] = commandLine.split(" ");
  return spawn(command, args, {
    stdio: "inherit",
    shell: false,
  });
}

const children = commands.map((commandLine) => {
  const child = spawnCommand(commandLine);

  child.on("error", (error) => {
    console.error(`Failed to start '${commandLine}':`, error.message);
    process.exitCode = 1;
  });

  child.on("exit", (code) => {
    if (code && code !== 0) {
      process.exitCode = code;
      children.forEach((processHandle) => {
        if (!processHandle.killed) {
          processHandle.kill();
        }
      });
    }
  });

  return child;
});

process.on("SIGINT", () => {
  children.forEach((child) => child.kill());
  process.exit(0);
});
