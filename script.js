// FORM SUBMIT
function submitForm() {
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
  
    let msg = `New Job Application:
  Name: ${name}
  Phone: ${phone}`;
  
    window.open(`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(msg)}`);
  }
  
  // SCROLL ANIMATION
  // RUN AFTER PAGE LOAD
window.addEventListener("load", () => {
  const elements = document.querySelectorAll('.fade-left, .fade-right');

  elements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add('show');
    }, index * 200); // stagger effect
  });
});


// FORM SUBMIT
function submitForm() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;

  let msg = `New Job Application:
Name: ${name}
Phone: ${phone}`;

  window.open(`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(msg)}`);
}