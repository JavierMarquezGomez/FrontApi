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
  getEmpresas();
  if (Cookies.get("rolAppGsi") === 'Administrador') {
    $("#selectDivSuc").change(function() { getFromDivision() });
  };
  
    let sucCodes = [];
    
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

        $("#selectDivSuc").append(
          `<option value="all">Todas</option>`
        );

        data.forEach(empresa => {
            sucCodes.push(empresa.Sociedad);
            $("#selectDivSuc").append(
              `<option value="${empresa.Sociedad}">${empresa.NombreEmpresa}</option>`
            );
          });
          getFromDivision();
        },
        error: function() {
          swal({
            title: "Error",
            type: "error",
            allowOutsideClick: false
          }).catch(swal.noop);
        }
      });
    }
    
    function getFromDivision() {
      let sociedad = $("#selectDivSuc").val();
    
      getBuzonEncuestas(sociedad);
    }
  
  
});

function getBuzonEncuestas(sociedad) {
  $.blockUI({
    message: "<h1>Buscando encuestas....</h1>",
    css: blockUiCssOptions
  });

  $.ajax({
    url: serverUri + "/v1/encuesta/h/" + sociedad,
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
  renderTableBuzon(data);
  renderTableNomina(data);
}

function renderTableBuzon(data) {
  let encuestasB = [];
  data.forEach(encuesta => {
    if (encuesta.tipoEncuesta === 1) {
      encuestasB.push([
          encuesta.idBuzon,
          encuesta.numeroEmpleado,
          encuesta.nombreEmpresa,
          encuesta.buzonMensaje,
          encuesta.buzonRespuesta,
          encuesta.calificacion,
          encuesta.encuestaMensaje,
          moment.utc(encuesta.fechaRespuesta).format('LLL')
        ]);
    }
  });

  if ($.fn.dataTable.isDataTable("#table-buzon")) {
      $("#table-buzon")
        .DataTable()
        .clear()
        .rows.add(encuestasB)
        .draw();
    } else {
      let table = $("#table-buzon").DataTable({
        language: {
          url: "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
        },
        data: encuestasB,
        rowCallback: translateStatus
      });
  }
  $("#table-buzon").DataTable().order(0,'desc');
}

function renderTableNomina(data) {
  let encuestasN = [];
  data.forEach(encuesta => {
    if (encuesta.tipoEncuesta === 3) {
      encuestasN.push([
        encuesta.idBuzon,
        encuesta.numeroEmpleado,
        encuesta.nombreEmpresa,
        encuesta.buzonMensaje,
        encuesta.buzonRespuesta,
        encuesta.calificacion,
        encuesta.encuestaMensaje,
        moment.utc(encuesta.fechaRespuesta).format('LLL')
      ]);
    }
  });

  if ($.fn.dataTable.isDataTable("#table-nomina")) {
    $("#table-nomina")
      .DataTable()
      .clear()
      .rows.add(encuestasN)
      .draw();
  } else {
    let table = $("#table-nomina").DataTable({
      language: {
        url: "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
      },
      data: encuestasN,
      rowCallback: translateStatus
    });
  }
}

function translateStatus(row, data, index) {
  switch (data[5]) {
    case true: // Sirvio
      $("td:eq(5)", row)
        .html("Sirvio")
        .addClass("bold font-blue");
      break;
    case false: // No Sirvio
      $("td:eq(5)", row)
        .html("No Sirvio")
        .addClass("bold font-red");
      break; 
    default:
      break;
  }
}

function descargarReporte(){
  let fecha = 'all';
  console.log("ready");
    $.ajax({
      url: serverUri + "/v1/encuesta/reporte/" + fecha,
      method: "GET",
      async: true,
      crossDomain: true,
      headers: {
        "content-type": "application/json",
        "cache-control": "no-cache"
      },
      processData: false,
      success: function(data) {
        JSONToCSVConvertor(data,"Reporte",true);
    }  
  });
}

function JSONToCSVConvertor(JSONData, ReportTitle, ShowLabel) {
  //If JSONData is not an object then JSON.parse will parse the JSON string in an Object
  var arrData = typeof JSONData != 'object' ? JSON.parse(JSONData) : JSONData;

  var CSV = '';
  //Set Report title in first row or line

  CSV += ReportTitle + '\r\n\n';

  //This condition will generate the Label/Header
  if (ShowLabel) {
    var row = "";

    //This loop will extract the label from 1st index of on array
    for (var index in arrData[0]) {

      //Now convert each value to string and comma-seprated
      row += index + ',';
    }

    row = row.slice(0, -1);

    //append Label row with line break
    CSV += row + '\r\n';
  }

  //1st loop is to extract each row
  for (var i = 0; i < arrData.length; i++) {
    var row = "";

    //2nd loop will extract each column and convert it in string comma-seprated
    for (var index in arrData[i]) {
      row += '"' + arrData[i][index] + '",';
    }

    row.slice(0, row.length - 1);

    //add a line break after each row
    CSV += row + '\r\n';
  }

  if (CSV == '') {
    alert("Invalid data");
    return;
  }

  //Generate a file name
  var fileName = "";
  //this will remove the blank-spaces from the title and replace it with an underscore
  fileName += ReportTitle.replace(/ /g, "_");

  var blog = new Blob([CSV],{type:'application/octet-stream'});
  const a = window.document.createElement('a');
  a.href = window.URL.createObjectURL(blog,{
          type: 'data:attachment/csv'
  });
  a.download = "reporteEncuestas.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}