import { execSync } from 'child_process';
import { writeFileSync } from 'fs';
try {
  const result = execSync('npx tsc --noEmit', {encoding: 'utf8', stdio: 'pipe'});
} catch (e) {
  writeFileSync('ts-errors.txt', e.stdout.toString(), 'utf8');
}
