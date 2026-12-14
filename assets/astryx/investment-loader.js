// The Google Apps Script frame may reuse this page for ten minutes. Revalidate
// only the small release module, keeping the full dashboard cacheable.
async function latest(){
  const release=import('./investment-release.js?check='+Date.now())
    .then(m=>m.default,()=>null);
  return Promise.race([release,new Promise(resolve=>setTimeout(()=>resolve(null),3000))]);
}
const current=await latest();
const {start}=await import('./investment.js?v='+(current??Date.now()));
start(async()=>{
  const next=await latest();
  return next!==null&&next!==current;
});
