import {defineTheme} from '@astryxdesign/core/theme';
import {stoneTheme} from '@astryxdesign/theme-stone/built';

const figtree = {
  family: 'Figtree',
  fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
};

export const promptTheme = defineTheme({
  name: 'prompt',
  extends: stoneTheme,
  // Keep Stone's JetBrains Mono stack for code.
  typography: {body: figtree, heading: figtree}
});
