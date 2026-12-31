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
  readonly accent: Color;
  readonly cold: Color;
  readonly chamber: Color;
}

export function readSceneColors(): SceneColors {
  const styles = getComputedStyle(document.documentElement);
  const token = (name: string) => new Color(styles.getPropertyValue(name).trim());
  const green = token('--brand-green');
  const dark = token('--mecf-blueprint-surface');
  const sage = token('--mecf-sage-chip');
  const accent = token('--mecf-accent-line');
  return {
    // Lighter than the backdrop, so the closed device stands out from it.
    shell: green.clone().lerp(sage, 0.32),
    board: green.clone().lerp(dark, 0.55),
    trace: accent,
    metal: token('--mecf-blueprint-muted'),
    chip: dark.clone(),
    line: sage,
    ink: token('--mecf-blueprint-ink'),
    accent,
    cold: token('--glow-cyan'),
    chamber: green.clone().lerp(dark, 0.6),
  };
}
