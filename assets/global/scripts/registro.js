$('#bttLogIn').on('click',function(){
  event.preventDefault();
    //Llamada para buscar si el usuario existe
    $.ajax({
        url: serverUri + '/v1/contingency/authenticate',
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
        if(xhr.status === 200){
          Cookies.set('rolContingency', 'Admin',{ expires:1});
          Cookies.set('empleadoContinency', result.NumeroEmpleado,{ expires:1});
          Cookies.set('empleadoNombre', result.Nombre,{ expires:1});
          $.unblockUI();
          $(location).attr('href', 'contingencyadmin.html');
        }
        if(xhr.status === 202){
          Cookies.set('rolContingency', 'User',{ expires:1});
          Cookies.set('empleadoContinency', result.NumeroEmpleado,{ expires:1});
          Cookies.set('empleadoNombre', result.Nombre,{ expires:1});
          $.unblockUI();
          $(location).attr('href', 'contingencyusuario.html');
        }  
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

