(function(){
  const priceEl=document.getElementById('price');
  const downEl=document.getElementById('down');
  const aprEl=document.getElementById('apr');
  const termEl=document.getElementById('term');
  const result=document.getElementById('result');
  document.getElementById('calc').addEventListener('click', ()=>{
    const P = parseFloat(priceEl.value)||0;
    const D = parseFloat(downEl.value)||0;
    const r = (parseFloat(aprEl.value)||0)/100/12;
    const n = Math.max(1, parseInt(termEl.value)||30)*12;
    const loan = Math.max(0, P - D);
    let payment = 0;
    if(r>0){
      payment = loan * (r * Math.pow(1+r, n)) / (Math.pow(1+r, n) -1);
    } else { payment = loan / n; }
    result.textContent = `Estimated monthly payment: $${payment.toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2})}`;
  });
})();