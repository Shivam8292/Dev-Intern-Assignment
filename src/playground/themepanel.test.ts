import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { COMPONENT_TOKENS } from '../tokens/component';
import { cssVarName } from '../tokens/emit';

describe('theme panel shell', () => {
  it('keeps a constant corner radius while library radius settings change', () => {
    const css = readFileSync(
      join(process.cwd(), 'src/playground/themepanel.css'),
      'utf8',
    );
    const panelRule = css.match(/\.tp\s*\{[^}]+\}/)?.[0] ?? '';
    expect(panelRule).toContain('border-radius: 20px');
    expect(panelRule).not.toMatch(/border-radius:\s*var\(--ev-radius/);
  });
});

describe('molecules CSS', () => {
  const css = readFileSync(
    join(process.cwd(), 'src/components/molecules/molecules.css'),
    'utf8',
  );

  it('uses the correctly spelled --ev-card-selected-border variable (Bug #2 regression)', () => {
    // The old code had a typo: --ev-card-selected-boder (missing r)
    // which never matched the emitted token, making the selected ring invisible.
    expect(css).toContain('--ev-card-selected-border');
    expect(css).not.toContain('--ev-card-selected-boder');
  });

  it('card.selected-border component token is emitted under the expected CSS var name', () => {
    const token = COMPONENT_TOKENS.tokens.find((t) => t.path === 'card.selected-border');
    expect(token, 'card.selected-border token must exist in component tokens').toBeDefined();
    // The emitted var name must match what molecules.css consumes
    expect(cssVarName(token!.path)).toBe('--ev-card-selected-border');
  });
});
