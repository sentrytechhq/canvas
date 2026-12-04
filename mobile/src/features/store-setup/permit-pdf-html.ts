import runtime from './permit-pdf-runtime.json';

/** The signed URL is used only by this local viewer, never an external viewer service. */
export function permitPdfHtml(url: string) {
  const safeUrl = JSON.stringify(url).replace(/</g, '\\u003c');
  return `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=4">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' data:; style-src 'unsafe-inline'; connect-src https:; img-src data: blob:; font-src data: blob:; worker-src blob: data:">
  <style>body{margin:0;padding:12px;background:#f1f1f1;font-family:system-ui}canvas{display:block;margin:0 auto 12px;max-width:100%;height:auto;background:white}#status{color:#666;text-align:center;padding:16px}button[hidden]{display:none}button{display:block;margin:12px auto;padding:12px;border:1px solid #aaa;border-radius:8px;background:white;color:#2f1005}</style></head>
  <body><div id="status" role="status">Loading permit...</div><div id="pages"></div><script type="module">
  const status=document.getElementById('status');
  const notify=value=>window.ReactNativeWebView?.postMessage(value);
  try {
    // Preload the bundled worker in this isolated view (no CDN or worker URL fetch).
    globalThis.pdfjsWorker=await import('data:text/javascript;base64,${runtime.worker}');
    const pdfjs=await import('data:text/javascript;base64,${runtime.library}');
    const pdf=await pdfjs.getDocument({url:${safeUrl},isEvalSupported:false,useSystemFonts:true,enableXfa:false}).promise;
    let next=1;
    const more=document.createElement('button');more.textContent='Show more pages';
    async function renderNext(){
      more.disabled=true;
      const end=Math.min(next+2,pdf.numPages);
      for(;next<=end;next++){
        const page=await pdf.getPage(next);const original=page.getViewport({scale:1});
        const scale=Math.min(2,Math.max(1,(window.innerWidth-24)/original.width));
        const viewport=page.getViewport({scale});const canvas=document.createElement('canvas');
        canvas.width=Math.floor(viewport.width);canvas.height=Math.floor(viewport.height);
        canvas.setAttribute('aria-label','Permit page '+next+' of '+pdf.numPages);
        document.getElementById('pages').appendChild(canvas);
        await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;page.cleanup();
      }
      status.textContent='Showing '+(next-1)+' of '+pdf.numPages+' pages';
      more.disabled=false;more.hidden=next>pdf.numPages;notify('ready');
    }
    more.onclick=()=>renderNext().catch(()=>{status.textContent='Could not load more pages. Close and retry.';notify('error');});
    document.body.appendChild(more);await renderNext();
  } catch {status.textContent='Could not display this PDF. Close and retry.';notify('error');}
  </script></body></html>`;
}
