const q = document.querySelectorAll('.q');
const a = document.querySelectorAll('.a');
const arr = document.querySelectorAll('.arrow');

for (let i = 0; i < q.length; i++) {
  q[i].addEventListener('click', () => {
    for (let j = 0; j < a.length; j++) {
      if (j !== i) {  
        a[j].classList.remove('a-opened');
        arr[j].classList.remove('arrow-rotated');
      }
    }

    
    a[i].classList.toggle('a-opened');
    arr[i].classList.toggle('arrow-rotated');
  });
}
