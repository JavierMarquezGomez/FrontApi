moment.locale('CDMX');

var rol = Cookies.get('rolAppGsi');

moment.updateLocale('CDMX', {
  months : [
      "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio",
      "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ],
  weekdays : [
    "Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"
  ]
});

$(document).ready(function() {
  getBuzonQuejas();
});

function getBuzonQuejas() {
  $.blockUI({
    message: "<h1>Buscando en el buzón....</h1>",
    css: blockUiCssOptions
  });

  $.ajax({
    url: serverUri + "/v1/buzon",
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
      renderTables(data);
    },
    error: function() {
      $.unblockUI();
    }
  });
}

function renderTables(data) {
  renderTableDenuncias(data);
  renderTableQuejas(data);
  renderTableSugerencias(data);
}

function renderTableDenuncias(data) {
  let denuncias = [];
  data.forEach(buzon => {
    if (buzon.Tipo === 1) {
      if(rol == 'Administrador' || rol == 'Buzon'){
        denuncias.push([
          buzon.Id,
          buzon.Estatus,
          moment.utc(buzon.Fecha).format('LLL'),
          buzon.Mensaje,
          (buzon.Mensaje).substring(0, 20) + '...',
          buzon.Respuesta,
          buzon.NombreEmpresa,
          buzon.Empresa,
          buzon.Sucursal,
          buzon.Empleado,
          buzon.Nombre
        ]);
      }else{
      denuncias.push([
        buzon.Id,
        buzon.Estatus,
        moment.utc(buzon.Fecha).format('LLL'),
        buzon.Mensaje,
        (buzon.Mensaje).substring(0, 20) + '...',
        buzon.NombreEmpresa,
        buzon.Empresa,
        buzon.Sucursal
      ]);
    }
    }
  });
  if(rol == 'Administrador' || rol == 'Buzon'){
    if ($.fn.dataTable.isDataTable("#table-denuncias")) {
      $("#table-denuncias")
        .DataTable()
        .clear()
        .rows.add(denuncias)
        .draw();
    } else {
      let table = $("#table-denuncias").DataTable({
        language: {
          url: "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
        },
        data: denuncias,
        columnDefs: [
          {
            targets: [3],
            visible: false 
          },
          {
            targets: [7],
            visible: false 
          },
          {
            targets: [-1],
            defaultContent:
            '<a href="javascript:;" class="btn default green-jungle btn-detail"><i class="fa fa-search"></i></a>' +
            '<a href="javascript:;" class="btn default blue btn-answer"><i class="fa fa-pencil"></i></a>'
          }
        ],
        rowCallback: translateStatus
      });
      $("#table-denuncias").DataTable().order(0,'desc').draw();
      tableButtonFunctions(1, table, data.Mensaje);
    }
  }else{
    if ($.fn.dataTable.isDataTable("#table-denuncias")) {
      $("#table-denuncias")
        .DataTable()
        .clear()
        .rows.add(denuncias)
        .draw();
    } else {
      let table = $("#table-denuncias").DataTable({
        language: {
          url: "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
        },
        data: denuncias,
        columnDefs: [
          {
            targets: [3],
            visible: false 
          },
          {
            targets: [5],
            visible: false 
          },
          {
            targets: [7],
            visible: false 
          },
          {
            targets: [9],
            visible: false 
          },
          {
            targets: [10],
            visible: false 
          },
          {
            targets: [-1],
            defaultContent:
            '<a href="javascript:;" class="btn default blue btn-answer" hidden><i class="fa fa-eye"></i></a>'
          }
        ],
        rowCallback: translateStatus
      });
      $("#table-denuncias").DataTable().order(0,'desc').draw();
      tableButtonFunctions(1, table, data.Mensaje);
    }
  }
}

function renderTableQuejas(data) {
  let quejas = [];
  data.forEach(buzon => {

    if (buzon.Tipo === 2) {
      quejas.push([
        buzon.Id,
        buzon.Estatus,
        moment.utc(buzon.Fecha).format('LLL'),
        buzon.Mensaje,
        buzon.Respuesta,
        buzon.NombreEmpresa,
        buzon.Empresa,
        buzon.Sucursal,
        buzon.Empleado,
        buzon.Nombre
      ]);
    }
  });
  if ($.fn.dataTable.isDataTable("#table-quejas")) {
    $("#table-quejas")
      .DataTable()
      .clear()
      .rows.add(quejas)
      .draw();
  } else {
    let table = $("#table-quejas").DataTable({
      language: {
        url: "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
      },
      data: quejas,
      columnDefs: [
        {
          targets: [3],
          visible: false
        },
        {
          targets: [4],
          visible: false
        },
        {
          targets: [6],
          visible: false
        },
        {
          targets: [-1],
          defaultContent:
            '<a href="javascript:;" class="btn default green-jungle btn-detail"><i class="fa fa-search"></i></a>' +
            '<a href="javascript:;" class="btn default blue btn-answer"><i class="fa fa-pencil"></i></a>'
        }
      ],
      rowCallback: translateStatus
    });
    $("#table-quejas").DataTable().order(0,'desc').draw();
    tableButtonFunctions(2, table, data.Mensaje);
  }
}

function renderTableSugerencias(data) {
  let sugerencias = [];
  data.forEach(buzon => {
    if (buzon.Tipo === 3) {
      sugerencias.push([
        buzon.Id,
        buzon.Estatus,
        moment.utc(buzon.Fecha).format('LLL'),
        buzon.Mensaje,
        buzon.Respuesta,
        buzon.NombreEmpresa,
        buzon.Empresa,
        buzon.Sucursal,
        buzon.Empleado,
        buzon.Nombre
      ]);
    }
  });

  if ($.fn.dataTable.isDataTable("#table-sugerencias")) {
    $("#table-sugerencias")
      .DataTable()
      .clear()
      .rows.add(sugerencias)
      .draw();
  } else {
    let table = $("#table-sugerencias").DataTable({
      language: {
        url: "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
      },
      data: sugerencias,
      columnDefs: [
        {
          targets: [3],
          visible: false
        },
        {
          targets: [4],
          visible: false
        },
        {
          targets: [6],
          visible: false
        },
        {
          targets: [-1],
          defaultContent:
            '<a href="javascript:;" class="btn default green-jungle btn-detail"><i class="fa fa-search"></i></a>' +
            '<a href="javascript:;" class="btn default blue btn-answer"><i class="fa fa-pencil"></i></a>'
        }
      ],
      rowCallback: translateStatus
    });
    $("#table-sugerencias").DataTable().order(0,'desc').draw();
    tableButtonFunctions(3, table, data);
  }
}

function translateStatus(row, data, index) {
  switch (data[1]) {
    case 1: // DENUNCIAS
      $("td:eq(1)", row)
        .html("Recibido")
        .addClass("bold font-red-thunderbird");
      $(".btn-answer", row).show();
      $(".btn-detail", row).hide();
      break;
    case 2: // QUEJAS
      $("td:eq(1)", row)
        .html("En Proceso")
        .addClass("bold font-yellow-crusta");
      $(".btn-answer", row).hide();
      $(".btn-detail", row).show();
      break; 
    case 3: // SUGERENCIAS
      $("td:eq(1)", row)
        .html("Contestado")
        .addClass("bold font-green-jungle");
      $(".btn-answer", row).hide();
      $(".btn-detail", row).show();
      break;
    default:
      break;
  }
}

function tableButtonFunctions(tipoTable, table, message) {
  let id = 0;
  switch (tipoTable) {
    case 1: // DENUNCIAS
    if(rol == 'Administrador' || rol == 'Buzon'){
      table.on("click", ".btn-answer", function() {
        let data = table.row($(this).parents("tr")).data();
        console.log('Data: ' + JSON.stringify(data));
        DenunciasAdminModal(data[0], data[3], data[6], data[8], data[9], data[10]);
      });
      table.on("click", ".btn-detail", function() {
        let data = table.row($(this).parents("tr")).data();
        detailModal(data[0], data[3], data[5], data[6], data[8], data[9], data[10]);
      });
    }else{
      table.on("click", ".btn-answer", function() {
        let data = table.row($(this).parents("tr")).data();
        console.log('Data: ' + JSON.stringify(data));
        DenunciasModal(data[0], data[3]);
      });
      table.on("click", ".btn-detail", function() {
        let data = table.row($(this).parents("tr")).data();
      });
    }
      break;
    case 2: // QUEJAS
      table.on("click", ".btn-answer", function() {
        let data = table.row($(this).parents("tr")).data();
        console.log('Data: ' + JSON.stringify(data));
        QuejasModal(data[0], data[3], data[6], data[7], data[8], data[9]);
      });
      table.on("click", ".btn-detail", function() {
        let data = table.row($(this).parents("tr")).data();
        detailModal(data[0], data[3], data[4], data[6], data[7], data[8], data[9]);
      });
      break;
    case 3: // SUGERENCIAS
      table.on("click", ".btn-answer", function() {
        let data = table.row($(this).parents("tr")).data();
        SugerenciasModal(data[0], data[3], data[6], data[7], data[8], data[9]);
      });
      table.on("click", ".btn-detail", function() {
        let data = table.row($(this).parents("tr")).data();
        detailModal(data[0], data[3], data[4], data[6], data[7], data[8], data[9]);
      });
      break;
    default:
      break;
  }
}

function DenunciasModal(id, mensaje) {
  console.log(id + " " + mensaje);
  swal
    .queue([
      {
        title: "Denuncia",
        html:
          '<div class="row">' +
          '	<div class="col-md-12">' +
          `		<textarea class="form-control" rows="8" cols="20" id="acomentarios" disabled>${mensaje}</textarea>` +
          "	</div>" +
          "</div>" +
          '<div class="modal-footer">' +
          "</div>",
        showCloseButton: true,
        showConfirmButton: false,
        showCancelButton: false,
        animation: true,
        width: 700,
        allowOutsideClick: false,
      }
    ])
    .catch(swal.noop);
}

function DenunciasAdminModal(id, mensaje, sociedad, division, noempleado, nombre) {
  swal
    .queue([
      {
        title: "Denuncia",
        html:
          '<div class="row">' +
          '	<div class="form-group col-md-4">' +
          "		<label>No. Empleado</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-barcode font-blue"></i>' +
          "			</span>" +
          `			<input id="anoempleado" class="input-error form-control" disabled value="${noempleado}">` +
          "		</div>" +
          "	</div>" +
          '	<div class="form-group col-md-8">' +
          "		<label>Nombre</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-user font-blue"></i>' +
          "			</span>" +
          `			<input id="anombre" class="input-error form-control" disabled value="${nombre}">` +
          "		</div>" +
          "	</div>" +
          "</div>" +
          '<div class="row">' +
          '	<div class="form-group col-md-4">' +
          "		<label>Sociedad:</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-barcode font-blue"></i>' +
          "			</span>" +
          `			<input id="anoempleado" class="input-error form-control" disabled value="${sociedad}">` +
          "		</div>" +
          "	</div>" +
          '	<div class="form-group col-md-4">' +
          "		<label>División:</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-user font-blue"></i>' +
          "			</span>" +
          `			<input id="anombre" class="input-error form-control" disabled value="${division}">` +
          "		</div>" +
          "	</div>" +
          "</div>" +
          '<div class="row">' +
          '<div class="col-md-12">' +
          `		<textarea class="form-control" rows="8" cols="20" id="acomentarios" disabled>${mensaje}</textarea>` +
          "</div>" +
          "</div>" +
          '<div class="row">' +
          '	<div class="form-group col-md-12">' +
          '		<label class="control-label">Respuesta</label>' +
          '		<textarea id="sugerenciaRespuesta" class="form-control" rows="4" cols="20"></textarea>' +
          "	</div>" +
          "</div>" +
          '<div class="modal-footer">' +
          `	<a href="javascript:;" class="btn btn-lg green-jungle" onclick="responderSugerencia(${id}); pushNotification();">Responder</a>` +
          "</div>",
        showCloseButton: true,
        showConfirmButton: false,
        showCancelButton: false,
        animation: true,
        width: 700,
        allowOutsideClick: false,
      }
    ])
    .catch(swal.noop);
}

function QuejasModal(id, mensaje, sociedad, division, noempleado, nombre) {
  swal
    .queue([
      {
        title: "Queja",
        html:
          '<div class="row">' +
          '	<div class="form-group col-md-4">' +
          "		<label>No. Empleado</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-barcode font-blue"></i>' +
          "			</span>" +
          `			<input id="anoempleado" class="input-error form-control" disabled value="${noempleado}">` +
          "		</div>" +
          "	</div>" +
          '	<div class="form-group col-md-8">' +
          "		<label>Nombre</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-user font-blue"></i>' +
          "			</span>" +
          `			<input id="anombre" class="input-error form-control" disabled value="${nombre}">` +
          "		</div>" +
          "	</div>" +
          "</div>" +
          '<div class="row">' +
          '	<div class="form-group col-md-4">' +
          "		<label>Sociedad:</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-barcode font-blue"></i>' +
          "			</span>" +
          `			<input id="anoempleado" class="input-error form-control" disabled value="${sociedad}">` +
          "		</div>" +
          "	</div>" +
          '	<div class="form-group col-md-4">' +
          "		<label>División:</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-user font-blue"></i>' +
          "			</span>" +
          `			<input id="anombre" class="input-error form-control" disabled value="${division}">` +
          "		</div>" +
          "	</div>" +
          "</div>" +
          '<div class="row">' +
          '<div class="col-md-12">' +
          `		<textarea class="form-control" rows="8" cols="20" id="acomentarios" disabled>${mensaje}</textarea>` +
          "</div>" +
          "</div>" +
          '<div class="row">' +
          '	<div class="form-group col-md-12">' +
          '		<label class="control-label">Respuesta</label>' +
          '		<textarea id="sugerenciaRespuesta" class="form-control" rows="4" cols="20"></textarea>' +
          "	</div>" +
          "</div>" +
          '<div class="modal-footer">' +
          `	<a href="javascript:;" class="btn btn-lg green-jungle" onclick="responderSugerencia(${id}); pushNotification();">Responder</a>` +
          "</div>",
        showCloseButton: true,
        showConfirmButton: false,
        showCancelButton: false,
        animation: true,
        width: 700,
        allowOutsideClick: false,
      }
    ])
    .catch(swal.noop);
}

function SugerenciasModal(id, mensaje, sociedad, division, noempleado, nombre) {
  swal
    .queue([
      {
        title: "Sugerencia",
        html:
        '<div class="row">' +
          '	<div class="form-group col-md-4">' +
          "		<label>No. Empleado</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-barcode font-blue"></i>' +
          "			</span>" +
          `			<input id="anoempleado" class="input-error form-control" disabled value="${noempleado}">` +
          "		</div>" +
          "	</div>" +
          '	<div class="form-group col-md-8">' +
          "		<label>Nombre</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-user font-blue"></i>' +
          "			</span>" +
          `			<input id="anombre" class="input-error form-control" disabled value="${nombre}">` +
          "		</div>" +
          "	</div>" +
          "</div>" +
          '<div class="row">' +
          '	<div class="form-group col-md-4">' +
          "		<label>Sociedad:</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-barcode font-blue"></i>' +
          "			</span>" +
          `			<input id="anoempleado" class="input-error form-control" disabled value="${sociedad}">` +
          "		</div>" +
          "	</div>" +
          '	<div class="form-group col-md-4">' +
          "		<label>División:</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-user font-blue"></i>' +
          "			</span>" +
          `			<input id="anombre" class="input-error form-control" disabled value="${division}">` +
          "		</div>" +
          "	</div>" +
          "</div>" +
          '<div class="row">' +
          '	<div class="col-md-12">' +
          `		<textarea class="form-control" rows="8" cols="20" id="acomentarios" disabled>${mensaje}</textarea>` +
          "	</div>" +
          "</div>" +
          '<div class="row">' +
          '	<div class="form-group col-md-12">' +
          '		<label class="control-label">Respuesta</label>' +
          '		<textarea id="sugerenciaRespuesta" class="form-control" rows="4" cols="20"></textarea>' +
          "	</div>" +
          "</div>" +
          '<div class="modal-footer">' +
          `	<a href="javascript:;" class="btn btn-lg green-jungle" onclick="responderSugerencia(${id}); pushNotification();">Responder</a>` +
          "</div>",
        showCloseButton: true,
        showConfirmButton: false,
        showCancelButton: false,
        animation: true,
        width: 700,
        allowOutsideClick: false,
      }
    ])
    .catch(swal.noop);
}

function detailModal(id, mensaje, respuesta, sociedad, division, noempleado, nombre) {
  swal
    .queue([
      {
        title: "Sugerencia",
        html:
        '<div class="row">' +
          '	<div class="form-group col-md-4">' +
          "		<label>No. Empleado</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-barcode font-blue"></i>' +
          "			</span>" +
          `			<input id="anoempleado" class="input-error form-control" disabled value="${noempleado}">` +
          "		</div>" +
          "	</div>" +
          '	<div class="form-group col-md-8">' +
          "		<label>Nombre</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-user font-blue"></i>' +
          "			</span>" +
          `			<input id="anombre" class="input-error form-control" disabled value="${nombre}">` +
          "		</div>" +
          "	</div>" +
          "</div>" +
          '<div class="row">' +
          '	<div class="form-group col-md-4">' +
          "		<label>Sociedad:</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-barcode font-blue"></i>' +
          "			</span>" +
          `			<input id="anoempleado" class="input-error form-control" disabled value="${sociedad}">` +
          "		</div>" +
          "	</div>" +
          '	<div class="form-group col-md-4">' +
          "		<label>División:</label>" +
          '		<div class="input-group input-icon right">' +
          '			<span class="input-group-addon">' +
          '				<i class="fa fa-user font-blue"></i>' +
          "			</span>" +
          `			<input id="anombre" class="input-error form-control" disabled value="${division}">` +
          "		</div>" +
          "	</div>" +
          "</div>" +
          '<div class="row">' +
          '	<div class="col-md-12">' +
          `		<textarea class="form-control" rows="8" cols="20" id="acomentarios" disabled>${mensaje}</textarea>` +
          "	</div>" +
          "</div>" +
          '<div class="row">' +
          '	<div class="form-group col-md-12">' +
          '		<label class="control-label">Respuesta</label>' +
          `		<textarea id="sugerenciaRespuesta" class="form-control" rows="4" cols="20" disabled>${respuesta}</textarea>` +
          "	</div>" +
          "</div>" +
          '<div class="modal-footer">' +
          "</div>",
        showCloseButton: true,
        showConfirmButton: false,
        showCancelButton: false,
        animation: true,
        width: 700,
        allowOutsideClick: false,
      }
    ])
    .catch(swal.noop);
}

function responderSugerencia(id){
  $.blockUI({
    message: "<h1>Enviando respuesta a sugerencia....</h1>",
    css: blockUiCssOptions
  });

  let modelo = {
    "id": id,
    "estatus":"3",
    "respuesta":$('#sugerenciaRespuesta').val()
  };
  $.ajax({
    url: serverUri + `/v1/buzon`,
    method: "PUT",
    crossDomain: true,
    data: JSON.stringify(modelo),
    headers: {
      "content-type": "application/json",
      "cache-control": "no-cache"
    },
    processData: false,
    success: function(data, statusText, xhr) {
      $.unblockUI();
      swal({
        title: `Listo!`,
        type: "success",
        confirmButtonText: "OK",
        showCloseButton: true,
        animation: true,
        allowOutsideClick: false
      })
        .then(function() {})
        .catch(swal.noop);
      getBuzonQuejas();
    },
    error: function() {
      swal({
        title: "Error, no se pudo guardar la respuesta",
        type: "error",
        confirmButtonText: "OK",
        showCloseButton: true,
        animation: true,
        allowOutsideClick: false
      })
        .then(function() {})
        .catch(swal.noop);
      $.unblockUI();
    }
  });
}

/**
   * PushNotification 
   * código 107 - Buzón
   */
function pushNotification() {
  console.log('TAG: ' + $("#anoempleado").val());
  let tag = $("#anoempleado").val();
  if (tag != ''){
    let pushURL = serverUri + '/v1/pushnotification';
  
    var dPayload = JSON.stringify({
      tag   : tag,
      code  : 106,
      message : "Tienes una respuesta de parte de Nosotros, consultala en tu buzon"
    });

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
        console.log(result);
      }
    });
  }
}

function historicoSugerencia(){

}