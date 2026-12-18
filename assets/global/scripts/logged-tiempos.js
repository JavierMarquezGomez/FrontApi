
var user = Cookies.get('empleadoNombre');
var rol = Cookies.get('rolContingency');

if(!user){
    $(location).attr('href', 'camsatiempos.html');
}

$('.username').text('Bienvenido ' + user);

function logOutTiempos(){
    Cookies.remove('empleadoContinency');
    Cookies.remove('rolContingncyGsi');
    Cookies.remove('empleadoNombre');
    $(location).attr('href', 'camsatiempos.html');
}