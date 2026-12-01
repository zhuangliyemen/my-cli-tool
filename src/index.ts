#!/usr/bin/env node

import { Command } from 'commander';
import { version } from './version.js';
import { helloCommand } from './commands/hello.js';

const program = new Command();

program
  .name('my-cli-tool')
  .description('A command line tool built with Node.js and TypeScript')
  .version(version, '-v, --version', '输出当前版本号');

program.addCommand(helloCommand);

program.parseAsync(process.argv);
