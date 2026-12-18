$(document).ready(function() {
  loadMensajesPrevios();
  getEmpresas();
});

function crearMensajeNuevo() {

  var modeloMensaje = {
    ano             : $("#anioMensaje").val(),
    mes             : $("#mesMensaje").val(),
    titulo          : $("#tituloMensaje").val(),
    mensaje         : $("#cuerpoMensaje").val(),
    empresa         : $("select#selectDivSoc option:checked").val(),
    division        : $("select#selectDivDiv option:checked").val(),
    nombreEmpresa   : $("#selectDivSoc :selected").text(),
    director        : $("#director").val()
  };

  console.log('NombreEmp: ' + modeloMensaje.nombreEmpresa);
  postMensajeNuevo(modeloMensaje);
}

function postMensajeNuevo(modeloMensaje) {
  console.log(modeloMensaje);
  $.blockUI({
    message : "<h1>Creando mensaje....</h1>",
    css     : blockUiCssOptions
  });
  $.ajax({
    url: serverUri + "/v1/direccion",
    method: "POST",
    async: true,
    crossDomain: true,
    headers: {
        "content-type": "application/json",
        "cache-control": "no-cache"
    },
    processData: false,
    data: JSON.stringify(modeloMensaje),
    success: function(data, statusText, xhr) {
      $.unblockUI();
      switch (xhr.status) {
        case 204:
          mensajeRepetido(modeloMensaje.ano, modeloMensaje.mes);
          break;
        default:
          mensajeCreado();
          sendPushNotification(modeloMensaje.nombreEmpresa);
          break;
      }
    },
    error: function() {
      $.unblockUI();
      swal({
        title: "Ocurrio un problema intente de nuevo.",
        type: "error",
        allowOutsideClick: false
      }).catch(swal.noop);
    }
  });
}

function mensajeCreado() {
  swal({
    title: "Mensaje Guardado con Exito",
    type: "success",
    confirmButtonText: "OK",
    showCloseButton: false,
    animation: false,
    allowOutsideClick: false
  })
    .then(function() {
      $("#anioMensaje").val("2017");
      $("#mesMensaje").val("1");
      $("#tituloMensaje").val("");
      $("#director").val("");
      $("#cuerpoMensaje").val("");
      $("#selectDivSoc").val(0);
      loadMensajesPrevios();
    })
    .catch(swal.noop);
}

function mensajeRepetido(anio, mes) {
  swal({
    title: `Ya existe un mensaje previo para el año ${anio} y el mes ${mes}.`,
    type: "error",
    confirmButtonText: "OK",
    showCloseButton: false,
    animation: false,
    allowOutsideClick: false
  })
    .then(function() {})
    .catch(swal.noop);
}

function getEmpresas() {
  $.ajax({
    url: serverUri + "/v1/empresas",
    method: "GET",
    async: true,
    crossDomain: true,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-cache"
    },
    processData: false,
    success: function(data, statusText, xhr) {
      data.forEach(empresa => {
        $("#selectDivSoc").append(
          `<option value="${empresa.Sociedad}"> ${empresa.NombreEmpresa} </option>`
        );
      });
      document.getElementById("selectDivSoc").value = Cookies.get('empresaAppGsi');

      getDivisiones();
    },
    error: function() {
      swal({
        title: "Ocurrio un problema al buscar las empresas",
        type: "error",
        allowOutsideClick: false
      }).catch(swal.noop);
    }
  });
}

function getDivisiones() {
  $("#selectDivDiv").empty();
  divCodes = [];divCodes = [];

  let sociedad = $("#selectDivSoc option:selected").val() !== null ? $("#selectDivSoc option:selected").val() : sucCodes[0];
  let nombreSoc = $("#selectDivSoc option:selected").text();

  $.ajax({
      url: serverUri + "/v1/sucursales/" + sociedad,
      method: "GET",
      async: true,
      crossDomain: true,
      headers: {
          "content-type": "application/json",
          "cache-control": "no-cache"
      },
      processData: false,
      success: function(data, statusText, xhr) {
          data.forEach(element => {
              divCodes.push(element.Clave);
              $("#selectDivDiv").append(
                  `<option value="${element.Clave}">${nombreSoc} ${element.Sucursal}</option>`
              );
          });
      },
      error: function() {
          swal({
            title: "Ocurrio un problema al buscar las sucursales",
            type: "error",
            type: "error",
            allowOutsideClick: false
          }).catch(swal.noop);
        }
  });

}

function loadMensajesPrevios() {
  $.blockUI({
    message: "<h1>Buscando historial de mensajes....</h1>",
    css: blockUiCssOptions
  });

  $.ajax({
    url: serverUri + "/v1/direccion",
    method: "GET",
    async: true,
    crossDomain: true,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-cache"
    },
    processData: false,
    success: function(data, statusText, xhr) {
      $.unblockUI();

      var mensajes = [];
      if(data != undefined) {
        for (let i = 0; i < data.length; i++) {
          const element = data[i];
          mensajes.push([
            element.ID,
            `${pickMonth(element.Mes)} / ${element.Ano}`,
            element.Titulo,
            element.Mensaje,
            element.Mensaje.substring(0, 35) + '...',
            element.Director,
            element.NombreEmpresa,
            element.Likes,
            element.Dislikes
          ]);
        };
      }

      if($.fn.dataTable.isDataTable("#tableMensajes")) {
        $("#tableMensajes")
          .DataTable()
          .clear()
          .rows.add(mensajes)
          .draw();
        table;
      } else {
        var table = $("#tableMensajes").DataTable({
          language: {
            url: "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
          },
          data: mensajes,
          columnDefs: [   
            {
              targets: -1,
              defaultContent:
                '<a href="javascript:;" class="btn btn-delete red"><i class="fa fa-trash"></i></a>' +
                '<a href="javascript:;" class="btn btn-show green"><i class="fa fa-search"></i></a>'
            },               
            {
              targets: [0],
              visible: false
            }, 
            {
              targets: [3],
              visible: false
            },               
          ],
        });
      }

      table.on("click", ".btn-delete", function() {
        var data = table.row($(this).parents("tr")).data();
        //console.log(data);
        deleteMensaje(data[0]);
      });

      table.on("click", ".btn-show", function() {
        let data = table.row($(this).parents("tr")).data();
        console.log('Data: ' + JSON.stringify(data));
        showMensaje(data);
      });

    },
    error: function() {
      swal({
        title: "Ocurrio un problema al buscar los mensajes previos",
        type: "error",
        allowOutsideClick: false
      }).catch(swal.noop);
    }
  });
}

function deleteMensaje(msgID) {

  $.blockUI({
    message : '<h1>Eliminando mensaje...</h1>',
    css     : blockUiCssOptions
  });

  $.ajax({
    url     : serverUri + "/v1/direccion?id=" + msgID,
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
        loadMensajesPrevios();
    }).catch(swal.noop); 
    },
    error: function (result) { 
      $.unblockUI();                   
      swal({
              title: "Error al eliminar mensaje",
              type: 'error',
              allowOutsideClick: false
          }).catch(swal.noop);
    }
  });

}

function showMensaje(data) {
  console.log('Data: ' + data);

  swal
    .queue([
      {
        title: "Mensaje de Dirección",
        html:
          '<div class="row">' +
          '	<div class="form-group col-md-5" hidden>' +
          "		<label>Id</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-barcode font-blue"></i>' +
          "			</span>" +
          '			<input id="idmsg" class="input form-control" disabled>' +
          "		</div>" +
          "	</div>" +
          '</div>' +
          '<div class="row">' +
          '	<div class="form-group col-md-6">' +
          "		<label>Título: </label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-file-text font-blue"></i>' +
          "			</span>" +
          '			<input id="titulomsg" class="input form-control" disabled>' +
          "		</div>" +
          "	</div>" +
          '	<div class="form-group col-md-6">' +
          "		<label>Director: </label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-user font-blue"></i>' +
          "			</span>" +
          '			<input id="directorname" class="input form-control" disabled>' +
          "		</div>" +
          "	</div>" +
          "</div>" +
          '<div class="row">' +
          '	<div class="form-group col-md-4">' +
          "		<label>Fecha: </label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-calendar font-blue"></i>' +
          "			</span>" +
          '			<input id="fecha" class="input form-control" disabled>' +
          "		</div>" +
          "	</div>" +
          '	<div class="form-group col-md-8">' +
          "		<label>Empresa: </label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-building-o font-blue"></i>' +
          "			</span>" +
          '			<input id="empresa" class="input form-control" disabled>' +
          "		</div>" +
          "	</div>" +
          "</div>" +
          '<div class="row">' +
          "</div>" +
          '<div class="row">' +
          '	<div class="col-md-12">' +
          '		<textarea class="form-control" rows="8" cols="20" id="mensaje" disabled></textarea>' +
          "	</div>" +
          "</div>" +
          '<div class="modal-footer">' +
          "</div>",
        showCloseButton: true,
        showConfirmButton: false,
        showCancelButton: false,
        animation: false,
        customClass: "animated rubberBand",
        width: 700,
        confirmButtonText: "Guardar",
        cancelButtonText: "Cancelar",
        cancelButtonColor: "#d33",
        allowOutsideClick: false,
        cancelButtonColor: "#d33"
      }
    ])
    .catch(swal.noop);
  $("#titulomsg").val(data[2]);
  $("#idmsg").val(data[0]);
  $("#directorname").val(data[5]);
  $("#mensaje").val(data[3]);
  $("#fecha").val(data[1]);
  $("#empresa").val(data[6]);
}

/**
   * PushNotification 
   * código 102 - Mensaje de dirección
   */
function sendPushNotification(empresa) {
  console.log(empresa);
  let tag = empresa;
  let pushURL = serverUri + '/v1/pushnotification';
  
  var dPayload = JSON.stringify({
    tag   : tag,
    code  : 102,
    message: "Mensaje del director general de " + tag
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

function pickMonth(pos) {

  let Months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  return Months[pos - 1];
}
