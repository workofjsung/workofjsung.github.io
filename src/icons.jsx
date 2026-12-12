import React from 'react';
import {Icon} from '@astryxdesign/core/Icon';

const artwork = ['grid','camera','layers','sun','bolt','person','bookmark','search','list','copy','wand','bookmark-filled','sliders'];
const glyphs = artwork.map(name => function LibraryGlyph(props) {
  return <img {...props} alt="" src={`./assets/library-icons/${name}.svg`} />;
});

export function AppIcon({index, filled = false}) {
  return <Icon icon={glyphs[filled && index===6 ? 11 : index]} size="md"/>;
}
