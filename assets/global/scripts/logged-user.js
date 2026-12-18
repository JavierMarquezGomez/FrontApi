
var user = Cookies.get('userAppGsi');

if(!user){
    $(location).attr('href', 'index.html');
}
$('.username').text('Bienvenido ' + Cookies.get('nombreAppGsi'));

function logOut(){
    Cookies.remove('userAppGsi');
    Cookies.remove('nombreAppGsi');
    Cookies.remove('empresaAppGsi');
    Cookies.remove('sucursalAppGsi');
    Cookies.remove('rolAppGsi');
    Cookies.remove('selectDiv');
    Cookies.remove('selectSoc');
    $(location).attr('href', 'index.html');
}