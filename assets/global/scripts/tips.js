$(document).ready(function() {
    getTips();
});

function crearTipNuevo() {
  var modeloTip = {
    tipo: $("#tipoTip").val(),
    titulo: $("#tituloTip").val(),
    mensaje: $("#mensajeTip").val(),
    activo: 1
  };
  postTipNuevo(modeloTip);
}

function postTipNuevo(modeloTip) {
  $.blockUI({
    message: "<h1>Creando Tip....</h1>",
    css: blockUiCssOptions
  });
  $.ajax({
    url: serverUri + "/v1/tips",
    method: "POST",
    async: true,
    crossDomain: true,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-cache"
    },
    processData: false,
    data: JSON.stringify(modeloTip),
    success: function(data, statusText, xhr) {
      $.unblockUI();
      mensajeGuardado();
      sendPushNotification();
    },
    error: function(xhr, textStatus, errorThrown) {
      $.unblockUI();
      mensajeError(xhr.statusText);
    }
  });
}

function mensajeGuardado() {
  swal({
    title: "Tip guardado con exito!!!",
    type: "success",
    allowOutsideClick: false
  }).then(function() {
    $("#tituloTip").val("");
    $("#mensajeTip").val("");
    $("#tipoTip").val("excel");
    getTips();
  }).catch(swal.noop);
}

function mensajeError(errorMsg) {
  swal({
    title: "Ocurrio un problema intente de nuevo.",
    text: errorMsg,
    type: "error",
    allowOutsideClick: false
  }).catch(swal.noop);
}

function getTips() {
  $.blockUI({
    message: "<h1>Buscando historial de tips....</h1>",
    css: blockUiCssOptions
  });
  
  $.ajax({
    url: serverUri + "/v1/tips/" + $('#tipoTipHistorial').val(),
    method: "GET",
    async: true,
    crossDomain: true,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-cache"
    },
    processData: false,
    success: function(data, statusText, xhr) {
      console.log('Tips: ' + JSON.stringify(data));
      $.unblockUI();
      //renderTableTips(data,$('#tipoTipHistorial').val());

      var tips = [];

      if (data != undefined) {
        for (let i = 0; i < data.length; i++) {
          const element = data[i];
  
          tips.push([
            data[i].id,
            data[i].Tipo,
            data[i].Titulo,
            data[i].Mensaje,
          ]);
        }
      }
      
      if($.fn.dataTable.isDataTable("#tips")) {
        $("#tips")
        .DataTable()
        .clear()
        .rows.add(tips)
        .draw();
        tableTips;
      } else {
        var tableTips = $("#tips").DataTable({
          language: {
            url:
              "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
          },
          columnDefs: [   
            {
              targets: -1,
              defaultContent:
                '<a href="javascript:;" class="btn default red"><i class="fa fa-trash"></i></a>'
            },            
            {
              targets: [0],
              visible: false
            },
            {
              targets: [1],
              visible: false
            }          
          ],
          data: tips,
          deferRender: true,
          pageLength: 20,
          autoWidth: true
        }); 
      }

      $("#tips tbody").on("click", "a", function() {
        var data = tableTips.row($(this).parents("tr")).data();
        console.log(data);
        deleteTip(data[0]);
      });

    },
    error: function(xhr, textStatus, errorThrown) {
      $.unblockUI();
      mensajeError(xhr.statusText);
    }
  });
}

function deleteTip(tipID) {

  $.blockUI({
    message : '<h1>Eliminando tip...</h1>',
    css     : blockUiCssOptions
  });

  $.ajax({
    url     : serverUri + "/v1/tips?id=" + tipID,
    method  : 'DELETE',
    async   : true,
    crossDomain: true,
    headers: {
        "content-type": "application/json"
    },
    success : function(result) {
      $.unblockUI();
      swal({
        title: result.message,
        type: 'success',
        allowOutsideClick: false
    }).then(function() {
        getTips();
    }).catch(swal.noop); 
    },
    error: function (result) { 
      $.unblockUI();                   
      swal({
              title: "Error al eliminar tip",
              type: 'error',
              allowOutsideClick: false
          }).catch(swal.noop);
    }
  });
}

/**
   * PushNotification 
   * código 103 - Tips
   */
  function sendPushNotification() {
    let tag = 'all';
    let pushURL = serverUri + '/v1/pushnotification';
    
    var dPayload = JSON.stringify({
      tag   : tag,
      code  : 103,
      message: "Nuevos Tips Disponibles"
    });
  
    $.ajax({
      url: pushURL,
      method: "POST",
      async: true,
      headers: {
        "content-type": "application/json"
      },
      processData: false,
      data: dPayload,
      success: function(result) {
        console.log(result);
      }
      
    });
  }
