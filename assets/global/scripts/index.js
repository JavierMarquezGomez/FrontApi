var user = Cookies.get('userAppGsi');
    if(user){
        $(location).attr('href', 'usuario.html');
    }

$('#bttLogIn').on('click',function(){
  event.preventDefault();
    //Llamada para buscar si el usuario existe
    $.ajax({
        url: serverUri + '/v1/usuario/authenticate',
        method: 'POST',
        headers: {
          "content-type": "application/json",
        },
        data: JSON.stringify({
          username: $('#user').val(),
          password: $('#psw').val()
        }),
        beforeSend:function(){
          $.blockUI({
              message: '<h1>Espere por favor....</h1>',
              css: blockUiCssOptions
          });
        }
      })
      .done(function (result,statusText,xhr) {
        if(xhr.status === 204){
          $.unblockUI();
          swal(
                'Opps..',
                xhr.status + ' - Usuario y/o contraseña invalidos',
                'error'
              )
        }     
        $.ajax({
          url: serverUri + '/v1/usuario/lastLogin',
          method: 'POST',
          headers: {
            "content-type": "application/json",
          },
          data: JSON.stringify({
            numeroEmpleado: result.numeroEmpleado,
            origen: "Web_app"
          })
        }).done()    
        $.ajax({
          url: serverUri + '/v1/usuario/' + result.numeroEmpleado + '/rol',
          method: 'GET',
          headers: {
            "content-type": "application/json",
          },
          beforeSend: function(){
            $.blockUI({
                message: '<h1>Ingresando....</h1>',
                css: blockUiCssOptions
            }); 
          }            
        })
        .done(function (usuario,statusText,xhr) {
          setTimeout(function () {
            if(xhr.status !== 204 && usuario.rol !== null){
              Cookies.set('userAppGsi', usuario.numeroEmpleado,{ expires:1});
              Cookies.set('nombreAppGsi', usuario.nombre,{ expires:1});
              Cookies.set('empresaAppGsi', usuario.sociedad,{ expires:1});
              Cookies.set('sucursalAppGsi', usuario.division,{ expires:1});
              Cookies.set('rolAppGsi', usuario.rol,{ expires:1});
              $.unblockUI();

              switch(usuario.rol){
                case 'Administrador':
                  $(location).attr('href', 'usuario.html');
                break;
                case 'AdministradorGSI':
                  $(location).attr('href', 'tips.html');
                break;
                case 'Gerente':
                  $(location).attr('href', 'dashboardA.html');
                break;
                case 'Supervisor':
                  $(location).attr('href', 'nomina.html');
                break;
                case 'SupervisorB':
                  $(location).attr('href', 'nomina.html');
                break;
                case 'Buzon':
                  $(location).attr('href', 'buzonQuejas.html');
                break;
                default:
                  $(location).attr('href', 'usuario.html');
              }

            }else{
              $.unblockUI();
              swal(
                  'Opps..',
                  xhr.status + ' - El usuario ' + $('#user').val() + ' no tiene rol asignado.',
                  'error'
                )
            }
          },600);
        })
        .fail(function(xhr, status, error) {
              $.unblockUI();
              swal(
                'Opps..',
                xhr.status + ' - Rol Invalido para el Usuraio ' + $('#user').val() ,
                'error'
              )
            });
      })
      .fail(function(xhr, errMsg, msg) {
          $.unblockUI();
          swal(
            'Opps..',
            xhr.status + ' - Las credenciales proporcionadas no son validas, intentalo de nuevo.',
            'error'
          )
      });
});//end bttlogin button click

