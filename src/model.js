import {catalog, redirects, searchAliases} from './catalog.js';

const norm=v=>v.toLowerCase().replace(/[\s\-‐‑–—_’']/g,'');
const families=[
['몽환 몽환적 몽환적인 꿈같은 신비 신비로운 dream dreamy surreal','Dreamlike|Ethereal|Mystical|otherworldly|Surrealism|Dreamy Glow|Dreamlike Double Exposure'],
['역광 백라이트 backlight backlighting 림라이트','Rim Lighting|Silhouette'],
['부드러운 부드럽게 부드러움 은은한 soft gentle smooth','soft|gentle|smooth'],
['수채 수채화 물감 watercolor watercolour','Watercolor'],
['유화 오일페인팅 oilpaint','Oil Painting'],
['평화 평화로운 차분한 조용한 잔잔한 calm peaceful','Serene|tranquil|Calm|Peaceful|Relaxed'],
['어두운 우울한 쓸쓸한 dark moody','Gloomy|Haunting|Film Noir|Eerie'],
['따뜻한 온기 포근한 아늑한 warm cozy','warm|cozy|golden hour|candlelight'],
['빛나는 반짝이는 반짝임 광채 glow shiny sparkling','glow|shiny|gleaming|glistening|glittering|sparkling|radiant|luminous'],
['접사 근접 근접촬영 확대 클로즈업 closeup macro','close-up|macro shot'],
['인물사진 초상화 인물화 portrait','Portrait|Close-up|Medium Shot'],
['조감도 항공뷰 탑뷰 부감 위에서 topview aerial','birds eye|bird’s-eye|overhead|high angle'],
['앙각 아래에서 로우앵글 lowangle','low angle|extreme low|worm’s eye|ground-level'],
['웃음 미소 웃는 행복한 기쁜 즐거운 smile happy','smile|happy|joyful|laughing'],
['영화 영화같은 시네마틱 cinematic','cinematic|film noir|anamorphic|hollywood'],
['복고 레트로 빈티지 retro vintage','retro|vintage|sepia|nostalgic'],
['빠른 빠르게 속도감 역동적인 fast','fast|swift|rapid|high-speed|whirlwind|dynamic'],
['흑백 모노톤 monochrome','monochrome|black and white|ilford'],
['반투명 투명한 비치는 translucent','transparent|translucent|sheer|gauzy|filmy'],
['야경 밤 밤빛 night','moonlit|moonlight|neon city|street lamps'],
['옆모습 측면 side','side view|side angle'],
['뒷모습 후면 backview','behind view'],
['색깔 색 색감 컬러 color colour','color|colour|pastel|dark blue|monochrome|complementary|gradient'],
['일러스트 만화 애니 애니메이션 anime','animation|anime|ghibli|pixar|pixel art'],
['사실적 실사 리얼 realistic','Realistic'],
['블러 흐림 아웃포커싱 보케 bokeh blur','shallow focus|soft focus|tilt shift'],
['노을 석양 일몰 황금시간 sunset','golden hour'],
['빛줄기 광선 갓레이 godrays','volumetric light'],
['미래 공상과학 sf scifi','futuristic|cyberpunk|spacesuit'],
['고급 고급스러운 럭셔리 luxury','upscale|posh|glamorous|ritzy|swanky'],
['빛 조명 라이팅 lighting','lighting|spotlights|moonlit|golden hour|neon glow|volumetric light']
].map(([words,targets])=>[words.split(' ').map(norm),targets.split('|').map(norm)]);

const sections = catalog.map(([name, groups]) => [name, groups.map(([label]) => label)]);
const all = catalog.flatMap(([name, groups], c) => groups.map(([label, topics, segments], s) => ({
  name, label, c, s,
  path: [name, label, ...topics].map(norm),
  items: segments.flatMap(([section, rows]) => rows.map(([id, en, ko, description, example]) => {
    const english = norm(en);
    const aliases = (searchAliases[id] || []).map(norm);
    const tags = families
      .filter(([, targets]) => targets.some(target => [english, ...aliases].some(word => word.includes(target))))
      .flatMap(([words]) => words);
    return {id, en, ko, section, english, korean: norm(ko), aliases, tags, description, example};
  }))
})));

const byId = new Map(all.flatMap(group => group.items.map(item => [item.id, {...item, group}])));

// The oldest bookmarks stored slash-separated expressions as a single three-part ID.
const previousBlocks = new Map();
for (const id of [...byId.keys(), ...Object.keys(redirects)]) {
  if (!/^\d+-\d+-\d+-\d+$/.test(id)) continue;
  const block = id.slice(0, id.lastIndexOf('-'));
  if (!previousBlocks.has(block)) previousBlocks.set(block, []);
  previousBlocks.get(block).push(id);
}
for (const parts of previousBlocks.values()) {
  parts.sort((a, b) => Number(a.split('-').pop()) - Number(b.split('-').pop()));
}
function restoreIds(ids) {
  if (!Array.isArray(ids)) return [];
  const canonical = ids.flatMap(id => previousBlocks.get(id) || [id]).map(id => redirects[id] || id);
  return [...new Set(canonical.filter(id => byId.has(id)))];
}
function rank(item, group, query) {
  if (!query) return 1;
  if (item.english === query || item.korean === query || item.aliases.includes(query)) return 0;
  if ([item.english, item.korean, ...item.aliases].some(word => word.includes(query))) return 1;
  if (item.tags.includes(query)) return 2;
  if (group.path.some(word => word.includes(query)) || norm(item.section).includes(query)) return 3;
  return 4;
}
export {all, sections, byId, restoreIds, norm, rank};
