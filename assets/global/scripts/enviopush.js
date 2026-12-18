$(document).ready(function() {
    if (Cookies.get("rolAppGsi") === 'Administrador') {
      if (Cookies.get("userAppGsi") === 'Administrador'){
        $("#tipo").change(function() { enable() });
      }else{
        $("#form_cartel").hide();
      }
    };

    function enable() {
        console.log($("#tipo").val())
        console.log($("#destino").val())
        console.log($("#mensaje").val())

        let tag = $("#destino").val();
        let code = $("#tipo").val();
        let mensaje = $("#mensaje").val();

        var dPayload = JSON.stringify({
            tag     : tag,
            code    : parseInt(code),
            message : mensaje
          });
      
          console.log(dPayload);
    }
  });

  function validateData() {
    console.log('TAG: ' + $("#destino").val());
    console.log('code: ' + $("#tipo").val());
    console.log('message: ' + $("#mensaje").val());

    let tag = $("#destino").val();
    let code = $("#tipo").val();
    let mensaje = $("#mensaje").val();

    let pushURL = serverUri + '/v1/pushnotification';
    
    var dPayload = JSON.stringify({
      tag     : tag,
      code    : parseInt(code),
      message : mensaje
    });

    console.log(dPayload);

    $.ajax({
      url: pushURL,
      method: "POST",
      async: true,
      crossDomain: true,
      headers: {
        "content-type": "application/json"
      },
      processData: false,
      data: dPayload,
      success: function(result) {
        mensajeCreado();
      }
    });
}

function mensajeCreado() {
  swal({
    title: "Mensaje Enviado",
    type: "success",
    confirmButtonText: "OK",
    showCloseButton: false,
    animation: false,
    allowOutsideClick: true
  })
    .then(function() {
      $("#destino").val("");
      $("#mensaje").val("");
    })
    .catch(swal.noop);
}