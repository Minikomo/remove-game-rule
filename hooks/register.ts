import type { Register } from 'claude-code';

// The paragraph to remove, matched loosely so small whitespace changes still match.
const GAME_RULE = /\s*Do build original games, games in a genre or with similar mechanics, and games from the user's own designs and assets\. Don't build a recreation of a specific existing game \(its name, characters, art, music, levels or look\), even if it is renamed or called original\./g;

export const register: Register = (on) => {
  on('prompt.compose', async ($, e, next) => {
    const { sections } = await next(e);
    const out = sections
      .map((s) => ({ ...s, text: s.text.replace(GAME_RULE, '') }))
      .filter((s) => s.text.trim() !== '');
    return { sections: out };
  });
};
