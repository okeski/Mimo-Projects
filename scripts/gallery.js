const zoom = document.querySelectorAll('#img');
const modal = document.querySelector('#modal');
const modalImg = document.querySelector('#modal-img');
const close = document.querySelector('#close-btn');

zoom.forEach((image) => {
  image.addEventListener('mouseover', ()=>{
    //image.style.width = '200px';
    //image.style.height = '200px';
    image.style.transform = 'scale(1.4)';
  });
  image.addEventListener('mouseout', ()=>{
    image.style.transform = 'scale(1)';
  }) 

  image.addEventListener('click', ()=>{
    modal.style.display = 'block';
    modalImg.src = image.src;
    modalImg.style.width = '250px';
    modalImg.style.height = '250px';
  });
});

close.addEventListener('click', ()=>{
  modal.style.display = 'none';
})

document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelector('#modal').style.display = 'none';
})