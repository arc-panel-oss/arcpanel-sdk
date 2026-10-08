import { version, arcpanel } from '../../package.json';
export const sdkVersion = version;
/** Oldest supported ArcPanel release. */
export const minPanelVersion = arcpanel.minPanelVersion;
export function versionCheck(
  onWarning: (message: string) => void,
): (version: string | null) => void {
  let checked = false;
  return (version) => {
    if (checked) return;
    checked = true;
    const match = version?.match(
      /^v?(\d+)\.(\d+)\.(\d+)(?:-([^+]+))?(?:\+.*)?$/,
    );
    const minimum = minPanelVersion.split('.').map(Number);
    const actual = match
      ? [Number(match[1]), Number(match[2]), Number(match[3])]
      : [];
    const different = actual.findIndex(
      (part, index) => part !== minimum[index],
    );
    const older =
      !match ||
      (different >= 0 ? actual[different]! < minimum[different]! : !!match[4]);
    if (older)
      onWarning(
        `ArcPanel ${version ?? '(version header missing)'} is older than the supported minimum ${minPanelVersion}.`,
      );
  };
}
