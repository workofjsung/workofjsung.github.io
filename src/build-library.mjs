import {build, transform} from 'esbuild';
import {readFile} from 'node:fs/promises';

// Keep Astryx's internal dynamic imports bundled as before. Splitting them too
// creates dozens of tiny shared dependencies on the initial mobile route.
const bundleControls = {
  name: 'bundle-controls',
  setup(builder) {
    builder.onLoad({filter:/node_modules[\\/]@astryxdesign[\\/].*\.js$/},async ({path})=>{
      const source=await readFile(path,'utf8');
      if (!source.includes('import(')) return {contents:source};
      const {code}=await transform(source,{supported:{'dynamic-import':false}});
      return {contents:code};
    });
  }
};

await build({
  entryPoints:{app:'src/astryx-entry.jsx'},
  bundle:true, minify:true, format:'esm', splitting:true,
  outdir:'assets/astryx', chunkNames:'library/[name]-[hash]',
  loader:{'.woff2':'file','.woff':'file'}, plugins:[bundleControls]
});
