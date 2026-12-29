import { Color } from 'three';

/** The 3D colours, mixed from the site's CSS tokens so the model follows the theme. */
export interface SceneColors {
  readonly shell: Color;
  readonly board: Color;
  readonly trace: Color;
  readonly metal: Color;
  readonly chip: Color;
  readonly line: Color;
  readonly ink: Color;
}

export function readSceneColors(): SceneColors {
  const styles = getComputedStyle(document.documentElement);
  const token = (name: string) => new Color(styles.getPropertyValue(name).trim());
  const green = token('--brand-green');
  const dark = token('--mecf-blueprint-surface');
  const ink = token('--mecf-blueprint-ink');
  return {
    shell: green.clone().lerp(dark, 0.35),
    board: green.clone().lerp(dark, 0.55),
    trace: token('--metal-gold'),
    metal: token('--mecf-blueprint-muted'),
    chip: dark.clone(),
    line: token('--mecf-sage-chip'),
    ink,
  };
}
