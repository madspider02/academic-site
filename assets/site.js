(() => {
  const input = document.querySelector('#pub-search');
  if (!input) return;
  const content = document.querySelector('article');
  const entries = Array.from(content.querySelectorAll('p')).filter(p => p.textContent.trim());
  const headings = Array.from(content.querySelectorAll('h2'));
  const counter = document.querySelector('#search-count');
  function search(){
    const value=input.value.trim().toLocaleLowerCase();
    let visible=0;
    for(const p of entries){
      p.hidden=!!value&&!p.textContent.toLocaleLowerCase().includes(value);
      if(!p.hidden)visible++;
    }
    for(const h of headings){
      let n=h.nextElementSibling,found=false;
      while(n&&n.tagName!=='H2'){if(n.tagName==='P'&&!n.hidden)found=true;n=n.nextElementSibling;}
      h.hidden=!!value&&!found;
    }
    counter.textContent=value ? '符合搜尋的項目：'+visible : '';
  }
  input.addEventListener('input',search);
})();
