/*
'ACTIVE' CLASS(DOC.HTML) WILL BE PRINTED ON EACH 
'DIV.ITEM' -[DIV.ITEM.ACTIVE]- ACORDING TO THE 'PREV/NEXT'
 BUTTONS, THAT IS, IF THERE ARE
 3'DIV.ITEM', THE 'ACTIVE' CLASS
 WILL HIJACK THE FIRST 'DIV.ITEM',
THEN THE SECOND 'DIV.ITEM'... AND SO ON.
FOR EACH 'DIV.ITEM'/ EACH DIV 
RECEIVES A CARDINAL, 
IN THIS CASE: 0, 1, 2.
(NODELIST
[DIV.ITEM.ACTIVE, DIV.ITEM, DIV.ITEM])
 WHEN
 CLICKING ON ONE OF THE TWO BUTTONS.
  FOR EXAMPLE, IF THE 'ACTIVE' 
  CLASS MATCHES CARDINAL 0[NODELIST PLACE]
  THEN WILL BE DISPLAYED ON THE SCREEN
  THE FIRST 'DIV.ITEM'.
  IF THE ACTIVE CLASS
  MATCHES CARDINAL 1 THEN
  WILL BE 
  DISPLAYED ON THE SCREEN THE SECOND
  DIV.ITEM, AND SO ON.
*/
//DOC/HTML MEMBERS OF THE
// JS DYNAMIC PROCESS
const items = document.querySelectorAll('.item');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

//ITEMS SIZE:
const totalItems = items.length;//3
//NODELIST[DIV.ITEM.ACTIVE, DIV.ITEM, DIV.ITEM]
console.log(items)


//div.item.active 0 - div.item 1 - div.item 2. 
/*
UNCRUSH A 'LET' THAT WILL 
REPRESENT THE NODELIST POSITION.
THIS 'LET' WILL RECEIVE A CARDINAL
ACCORDING TO THE POSITION OF
TRAVELING CLASS

REMARK: TAKE ACTIVE CLASS
FROM DIV.ITEM 0 OR 1 OR 2
TO ANOTHER, THROUGH THE 'ACTIVE LET' 
*/
let active = 0;//THE FIRST 'DIV.ITEM'.

/*KNOW WHEN THE 'NEXTBTN' BUTTON WAS
CLICKED...SO I CAN CHANGE THE
'ACTIVE' CLASS POSITION/'DIV.ITEM'*/

//GIVE LIFE TO THE BUTTONs
//MAKE THE BOTTOM WAKE UP AND SMELL COFFEE
nextBtn.onclick = () => {

//GO TO 'DOC/HTML' AND LOOKING FOR SOMEONE WITH THE CLASS ACTIVE
let activeOld = document.querySelector('.active');
  
//TAKE AWAY THE CLASS ACTIVE(DOC/HTML):
activeOld.classList.remove('active');

if(active >= totalItems - 1){
  active = 0;
  items[active].classList.add('active');
}else{
  active  = active + 1;
  items[active].classList.add('active');

}

///active = active >= totalItems - 1? 0 : active + 1;
///items[active].classList.add('active');

}


/*KNOW WHEN THE 'PREVBTN' BUTTON WAS
CLICKED...SO I CAN CHANGE THE
'ACTIVE' CLASS POSITION/'DIV.ITEM' */

// ***MAKE PREVBTN WAKE UP AND SMELL COFFEE:***
prevBtn.onclick = () => {

//GO TO 'DOC/HTML' AND LOOKING FOR SOMEONE WITH THE CLASS ACTIVE
let activeOld = document.querySelector('.active');

//TAKE AWAY THE CLASS ACTIVE(DOC.HTML):
activeOld.classList.remove('active');

if(active <= 0){
  active = totalItems - 1;
  items[active].classList.add('active');
}else{
  active  = active - 1;
  items[active].classList.add('active');

}

///active = active <= 0? totalItems - 1 :  active - 1;

///items[active].classList.add('active');

}