let modal = document.getElementById('myModal');
let modalImg = document.getElementById('modalImg');

function openModal(imageScr){
	modal.style.display="block";
	modalImg.src=imageScr;
}

function closeModal() {
	modal.style.display = 'none';
}