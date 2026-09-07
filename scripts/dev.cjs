// Keep the existing CRA toolchain while accepting hosted-preview CLI flags.
const args = process.argv.slice(2);
const readFlag = (name) => {
  const index = args.indexOf(name);
  return index === -1 ? undefined : args[index + 1];
};
const previewHost = readFlag('--host');
const previewPort = readFlag('--port');
if (previewHost) process.env.HOST = previewHost;
if (previewPort) {
  if (!/^\d+$/.test(previewPort) || Number(previewPort) < 1 || Number(previewPort) > 65535) {
    throw new Error('The preview port must be between 1 and 65535.');
  }
  process.env.PORT = previewPort;
}
process.env.BROWSER = 'none';
// CRA exits when the port is occupied in the preview's non-interactive process.
require('react-scripts/scripts/start');
