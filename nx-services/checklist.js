(() => {
 const boxes = [...document.querySelectorAll('.checklist input')];
 function update(){
   document.getElementById('progress').textContent = boxes.filter(b=>b.checked).length + ' / ' + boxes.length + ' preparation steps · No application submitted';
 }
 boxes.forEach(b=>b.addEventListener('change',update));
 update();
})();
