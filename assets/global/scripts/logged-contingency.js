
var user = Cookies.get('empleadoNombre');
var rol = Cookies.get('rolContingency');

if(!user){
    $(location).attr('href', 'registro.html');
}

$('.username').text('Bienvenido ' + user);

function logOutCont(){
    Cookies.remove('empleadoContinency');
    Cookies.remove('rolContingncyGsi');
    Cookies.remove('empleadoNombre');
    $(location).attr('href', 'registro.html');
}