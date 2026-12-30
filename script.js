const openBtn=document.getElementById('openNote');
const notePage=document.getElementById('notePage');
openBtn.onclick=function(){notePage.hidden=!notePage.hidden;render();};
function getNotes(){try{return JSON.parse(localStorage.getItem('rizwanNotes')||'[]')}catch(e){return[]}}
var trashIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>';
var shownNotes=[];
function render(){
 var box=document.getElementById('notes');
 shownNotes=getNotes();
 if(!shownNotes.length){box.innerHTML='<p class="no-notes">No saved notes yet. Write your first feeling above.</p>';return;}
 box.innerHTML=shownNotes.map(function(n,i){
  return '<div class="note"><b>'+n.author+'</b><br>'+n.text.replace(/</g,'&lt;')+'<br><small>'+n.date+'</small>'+
  '<button type="button" class="del" data-index="'+i+'">'+trashIcon+'Delete</button></div>';
 }).join('');
}
var delModal=document.getElementById('delModal');
var delCancel=document.getElementById('delCancel');
var delConfirm=document.getElementById('delConfirm');
var pendingNote=null, lastDelBtn=null;
document.getElementById('notes').addEventListener('click',function(e){
 var btn=e.target.closest('.del'); if(!btn)return;
 pendingNote=JSON.stringify(shownNotes[btn.dataset.index]);
 lastDelBtn=btn;
 delModal.classList.add('open');
 delCancel.focus({preventScroll:true});
});
function closeModal(){
 delModal.classList.remove('open');
 pendingNote=null;
 if(lastDelBtn&&lastDelBtn.isConnected)lastDelBtn.focus({preventScroll:true});
}
delCancel.addEventListener('click',closeModal);
delConfirm.addEventListener('click',function(){
 if(pendingNote===null)return;
 var notes=getNotes();
 var i=notes.findIndex(function(n){return JSON.stringify(n)===pendingNote;});
 if(i>-1){notes.splice(i,1);localStorage.setItem('rizwanNotes',JSON.stringify(notes));}
 closeModal();
 render();
});
delModal.addEventListener('click',function(e){if(e.target===delModal)closeModal();});
delModal.addEventListener('keydown',function(e){
 if(e.key==='Escape')closeModal();
 if(e.key==='Tab'){e.preventDefault();(document.activeElement===delCancel?delConfirm:delCancel).focus();}
});
document.getElementById('saveNote').onclick=function(){
 var text=document.getElementById('noteText').value.trim(); if(!text)return;
 var notes=getNotes();
 notes.unshift({author:document.getElementById('author').value,text:text,date:new Date().toLocaleString()});
 localStorage.setItem('rizwanNotes',JSON.stringify(notes));
 document.getElementById('noteText').value=''; render();
};
render();

// Hamburger menu
var menuBtn=document.getElementById('menuBtn');
var sideMenu=document.getElementById('sideMenu');
function setMenu(open){
 sideMenu.classList.toggle('open',open);
 menuBtn.setAttribute('aria-expanded',open);
 menuBtn.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menuBtn.addEventListener('click',function(){setMenu(!sideMenu.classList.contains('open'));});
document.addEventListener('click',function(e){
 // close on a menu link or any click outside the menu and its button
 if(e.target.closest('#sideMenu a')||!e.target.closest('#sideMenu, #menuBtn'))setMenu(false);
});
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'&&sideMenu.classList.contains('open')){setMenu(false);menuBtn.focus();}
});

// Section 4: clicking the card opens the 14 January site (the button is a normal link)
document.getElementById('section4').addEventListener('click',function(e){
 if(e.target.closest('a'))return;
 window.open('https://rizwanulhoque51-dot.github.io/happy-birthday-wife/','_blank','noopener,noreferrer');
});
