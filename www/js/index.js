var video = document.getElementById('cameraVideo');
var btnCapture = document.getElementById('btnCapture');
var gallery = document.getElementById('gallery');
var emptyMsg = document.getElementById('emptyMsg');
var canvas = document.getElementById('captureCanvas');

var images = [];

document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady() {
    initCamera();
    btnCapture.addEventListener('click', capturePhoto);
}


// iniciar la cámara
function initCamera() {
    var constraints = {
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false
    };

    navigator.mediaDevices.getUserMedia(constraints)
        .then(function(stream) {
            video.srcObject = stream;
        })
        .catch(function(err) {
            console.error('Error al acceder a la cámara:', err);
            alert('No se puede acceder a la cámara. Revisa permisos.');
        });
}

// captrar foto
function capturePhoto() {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // dibujar el video en el canvas
    var ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);

    var dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    images.push(dataUrl);
    addPhotoToGallery(dataUrl); // añadir foto a la galeria
    updateEmptyMessage(); // actualizar el mensaje de galeria vacia
}

// añadir la foto a la galería
function addPhotoToGallery(dataUrl) {
    var item = document.createElement('div');
    item.className = 'gallery-item';

    // creamos el elemento img y le metemos la source
    var img = document.createElement('img');
    img.src = dataUrl;

    // cuando le hacemos click, mostramos la imagen en fullscreen
    item.addEventListener('click', function() {
        var clickedImage = this.querySelector('img');
        showFullImage(clickedImage.src);
    });

    item.appendChild(img); // metemos la imagen en el contenedor item
    gallery.insertBefore(item, gallery.firstChild); // insertar el contenedor en la galeria
}

// mostrar la imagen en fullscreen
function showFullImage(src) {
    var overlay = document.createElement('div');
    // le metemos las clases inicialmente para que se cree oculto
    overlay.className = 'overlay hidden';
    
    // creamos el elemento img y le metemos la src
    var img = document.createElement('img');
    img.src = src;
    img.className = 'fullscreen-img';
    
    // en el overlay ponemos la imagen
    overlay.appendChild(img);

    // cerrarlo al hacer click al overlay
    overlay.addEventListener('click', function() {
        overlay.classList.add('hidden');

        setTimeout(() => {
            document.body.removeChild(overlay);
        }, 300);
    });
    
    document.body.appendChild(overlay); // ponemos el overlay
    
    setTimeout(function() {
        // le quitamos la clase pero esperando 10ms para que aparezca con la transición
        overlay.classList.remove('hidden');
    }, 10);
}

// actualizar el mensaje de galeria vacía
function updateEmptyMessage() {
    if (images.length > 0) {
        emptyMsg.classList.add('hidden');
    } else {
        emptyMsg.classList.remove('hidden');
    }
}
