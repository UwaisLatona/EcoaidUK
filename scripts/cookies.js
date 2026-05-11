document.addEventListener("DOMContentLoaded", function() {

var cookie_popup = document.getElementById("cookies-popup");
var accept_cookie = document.getElementById("cookies-accept");
var manage_cookie = document.getElementById("cookies-manage");

accept_cookie.onclick = function() {
    cookie_popup.style.display = 'none';
}

manage_cookie.onclick = function() {
    cookie_popup.style.display = 'none';
}
});