import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Values reach AppleScript only as arguments, never as script text, so a subject
// or address cannot change what the script does.
const SCRIPT = `on run argv
  set theSubject to item 1 of argv
  set theRecipient to item 2 of argv
  set theBody to read (POSIX file (item 3 of argv)) as «class utf8»
  tell application "Mail"
    set theMessage to make new outgoing message with properties {subject:theSubject, content:theBody, visible:false}
    tell theMessage to make new to recipient at end of to recipients with properties {address:theRecipient}
    send theMessage
  end tell
end run
`;

export function osascriptArgs({ to, subject, bodyPath }) {
  return { script: SCRIPT, args: ['-', subject, to, bodyPath] };
}

// Sends a plain-text email through Apple Mail using its default account.
export async function sendWithAppleMail({ to, subject, body }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'usage-report-'));
  const bodyPath = path.join(dir, 'body.txt');
  try {
    fs.writeFileSync(bodyPath, body, { mode: 0o600 });
    const { script, args } = osascriptArgs({ to, subject, bodyPath });
    await new Promise((resolve, reject) => {
      const child = spawn('osascript', args, { stdio: ['pipe', 'ignore', 'pipe'] });
      let stderr = '';
      child.stderr.on('data', (chunk) => { stderr += chunk; });
      child.on('error', reject);
      child.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`Apple Mail send failed: ${stderr.trim() || `exit ${code}`}`))));
      child.stdin.end(script);
    });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
