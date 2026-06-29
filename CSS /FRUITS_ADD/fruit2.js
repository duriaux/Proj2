const items = document.querySelectorAll('.item');
const prev = document.querySelector('#prev');
const next = document.querySelector('#next');

//NODE LIST:SIZE.
//[ITEM0, ITEM1, ITEM2]
const itemSize = items.length;//3
let active = 0;


prev.onclick = () => {

const activePosition = document.querySelector('.active');
activePosition.classList.remove('active');

active = active <= 0 ? itemSize -1 : active - 1;

items[active].classList.add('active');

}

next.onclick = () => {
    
    const activePosition = document.querySelector('.active');
    activePosition.classList.remove('active');

    active = active >= itemSize - 1 ? 0 : active + 1;

items[active].classList.add('active');

}