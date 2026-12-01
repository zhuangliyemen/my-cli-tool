import { Command } from 'commander';

export const helloCommand = new Command('hello')
  .description('打印一条问候信息')
  .argument('<name>', '问候对象的名字')
  .option('-u, --upper', '将问候转为大写')
  .action((name: string, options: { upper?: boolean }) => {
    const message = `Hello, ${name}!`;
    console.log(options.upper ? message.toUpperCase() : message);
  });
