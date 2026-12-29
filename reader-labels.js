// Both archived viewers populate the same dialog when an entry opens.
// Keep their original documents, archived scripts and download URLs intact.
(() => {
  const panel = document.getElementById('panel')
  function syncLabels() {
    const resume = panel.dataset.page === 'resume'
    panel.toggleAttribute('data-nosnippet', resume)
    if (!resume) return
    const link = panel.querySelector('a[download][href*=".pdf"]')
    if (link) link.download = 'XueGao-个人简历.pdf'
    const heading = panel.querySelector('#heading.cv-sr')
    if (heading) heading.textContent = 'XueGao 的个人简历'
    const page = panel.querySelector('#cv-page')
    if (page) page.alt = '个人简历原图，点击放大'
  }
  new MutationObserver(syncLabels).observe(panel, {
    attributes: true,
    attributeFilter: ['data-page', 'open']
  })
  syncLabels()
})()
