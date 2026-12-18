var numempleado = Cookies.get('empleadoContinency');

function registrarentrada(){
  var d = new Date();
  var n = d.getTimezoneOffset();
  var u = -n/60;
  //console.log("marcajes 2: " + u);
  $.ajax({
    url: serverUri + '/v1/contingency/registroentrada',
    method: 'POST',
    headers: {
      "content-type": "application/json"
    },
    data: JSON.stringify({
      NumeroEmpleado : numempleado,
      HusoHorario :  u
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
            xhr.status + ' - Válida con tu jefe de factor humano porque no tienes permiso de registrar',
            'error'
          )
    }
    else if(xhr.status === 200){
      swal(
        'Bienvenido..',
        xhr.status + ' - Excelente jornada',
        'success'
      )
      $.unblockUI();
    }
    else if(xhr.status === 206){
      swal(
        'Opps..',
        xhr.status + ' - Fuera de horario',
        'error'
      )
      $.unblockUI();
    }else if(xhr.status === 208){
      swal(
        'Opps..',
          xhr.status + ' - Solo una checada al dia :)',
        'error'
      )
      $.unblockUI();
    }else{
      $.unblockUI();
      swal(
        'Opps..',
        xhr.status + ' - Ocurrio un error.',
        'error'
      )
    } 
  })
  .fail(function(xhr, errMsg, msg) {
      $.unblockUI();
      swal(
        'Opps..',
        xhr.status + ' - Hubo un error.',
        'error'
      )
  });
}

function registrarsalida(){
  var d = new Date();
  var n = d.getTimezoneOffset();
  var u = -n/60;
  
   var checada = Date.now();
           var d = new Date(checada),
               month = '' + (d.getMonth() + 1),
               day = '' + d.getDate(),
               year = d.getFullYear(),
               hour = '' + d.getHours(),
               minute = '' + d.getMinutes();
           if (month.length < 2)
               month = '0' + month;
           if (day.length < 2)
               day = '0' + day;
           if (hour.length < 2)
               hour = '0' + hour;
           if (minute.length < 2)
               minute = '0' + minute;


           var f = year + "-" + month + "-" + day + " " + hour + ":" + minute;

  console.log("marcajes: " + u);

  $.ajax({
    url: serverUri + '/v1/contingency/registrosalida',
    method: 'POST',
    headers: {
      "content-type": "application/json"  
    },
    data: JSON.stringify({
      NumeroEmpleado : numempleado,
      HusoHorario  : u
    }),
    beforeSend:function(){
      $.blockUI({
          message: '<h1>Espere por favor....</h1>',
          css: blockUiCssOptions
      });
    }
  })
  .done(function (result,statusText,xhr) {
    if(xhr.status === 200){
      swal(
        'Hasta pronto..',
        xhr.status + ' - Gracias' + f,
        'success'
      )
      $.unblockUI();
    } 
    else if(xhr.status === 206){
      swal(
        'Ups..',
        xhr.status + ' - Fuera de horario permitido',
        'error'
      )
      $.unblockUI();
    }
    else if(xhr.status === 204){
      $.unblockUI();
      swal(
            'Opps..',
            xhr.status + ' - Válida con tu jefe de factor humano porque no tienes permiso de registrar',
            'error'
          )
    }else if(xhr.status === 208){
      swal(
        'Opps..',
        xhr.status + ' - Solo puedes checar una vez por dia' ,
        'error'
      )
      $.unblockUI();
    }
    else{
      $.unblockUI();
      swal(
        'Opps..',
        xhr.status + "- Ocurrio un error",
        'error'
      )
    }
  })
  .fail(function(xhr, errMsg, msg) {
      $.unblockUI();
      swal(
        'Opps..',
        xhr.status + errMsg,
        'error'
      )
  });
}