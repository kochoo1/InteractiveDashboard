(() => {
'use strict';

const forms =
document.querySelectorAll('.needs-validation');

Array.from(forms).forEach(form => {

form.addEventListener('submit', function(event){

if(!form.checkValidity()){

event.preventDefault();
event.stopPropagation();

}else{

event.preventDefault();

alert("Form submitted successfully!");

const modal =
bootstrap.Modal.getInstance(
document.getElementById('contactModal')
);

modal.hide();

form.reset();
form.classList.remove('was-validated');

}

form.classList.add('was-validated');

});

});

})();