// One answer to "where do this plugin's own runtime files go?".
//
// Three places need it, and they must agree with each other: the Tabby instance's
// data directory (read by the surface table), the job file the agent polls (written
// by the caller, read by a separate process Tabby starts), and the setup script that
// writes the instance config. Each used to name one machine's layout --
// `E:\DaShaoHuo\cache` -- and all three broke together when that drive stopped
// existing. That read like a broken surface rather than a moved directory, which is
// the expensive kind of wrong answer.
//
// So a machine states its cache root once, in one variable, and the three agree by
// construction.

import { homedir } from 'node:os';
import { join } from 'node:path';

/**
 * @returns this machine's cache root: `DSS_CACHE` when set, else `$DSH_HOME/cache`,
 *   else the user's own `~/.cache`. Never a drive letter of its own.
 */
export function cacheRoot() {
  const stated = process.env.DSS_CACHE;
  if (stated) return stated;
  const home = process.env.DSH_HOME;
  return home ? join(home, 'cache') : join(homedir(), '.cache');
}
