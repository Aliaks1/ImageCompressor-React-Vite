import React from 'react'
function formatKB(bytes){ return (bytes/1024).toFixed(1)+' KB' }
export default function ABImageCard({ file, outFile }){
  const origUrl=URL.createObjectURL(file)
  const outUrl=outFile ? URL.createObjectURL(outFile) : null
  const orig=file.size; const cur=(outFile?outFile.size:file.size); const saved=Math.max(0,orig-cur); const pct=orig?Math.round((saved/orig)*100):0
  return (<div className="card">
    <h4>{file.name} {outFile && <span className="badge">po kompresji</span>}</h4>
    <div className="compare">
      <figure><img src={origUrl} alt={`${file.name} oryginał`}/><figcaption>Oryginał • {formatKB(orig)}</figcaption></figure>
      <figure>{outUrl ? <img src={outUrl} alt={`${file.name} po kompresji`}/> : <div style={{height:'100%',display:'grid',placeItems:'center',border:'1px dashed #e5ecf6',borderRadius:12,color:'#8aa3c2'}}>Brak wyniku</div>}<figcaption>Po kompresji • {formatKB(cur)} • Oszczędność: {pct}%</figcaption></figure>
    </div>
    {outFile && (<div style={{marginTop:10}}><a download={outFile.name} href={outUrl} className="small">Pobierz wynik</a></div>)}
  </div>)}
