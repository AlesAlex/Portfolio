var lightbox = null;

function createLightbox(){
	lightbox = document.createElement('div');
	lightbox.id = 'lightbox';
	document.body.appendChild(lightbox);
	lightbox.addEventListener('click', e=>{
		lightbox.classList.remove('visible');
		while(lightbox.firstChild){
			lightbox.removeChild(lightbox.firstChild);
		}
	});
}

function handleZoomableImageClicks(){
	const zoomableImages = document.querySelectorAll('.zoomable');
	zoomableImages.forEach(zoomableImage =>{
		zoomableImage.addEventListener('click', e => {
			lightbox.classList.add('visible');
			const zoomedImg = document.createElement('img');
			zoomedImg.src = zoomableImage.src;
			lightbox.appendChild(zoomedImg);
		});
	});
}

createLightbox()
handleZoomableImageClicks()