document.getElementById("newsletter-form").addEventListener("submit", function (e)  {
    e.preventDefault();
    alert("Thank You! We'll notify you when we're live");
    this.reset();
});