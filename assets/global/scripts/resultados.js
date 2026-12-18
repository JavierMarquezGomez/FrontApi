var rol = Cookies.get('rolAppGsi');
var surveys = [];

$(document).ready(function() {
  if (Cookies.get("rolAppGsi") === 'Administrador') {
    getEncuestasActivas();
  };
});

function getEncuestasActivas() {
  $.blockUI({
    message: "<h1>Buscando encuestas....</h1>",
    css: blockUiCssOptions
  });

  $.ajax({
    url: serverUri + "/v1/survey/",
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
      fillselect(data);
    },
    error: function() {
      $.unblockUI();
    }
  });
}

function fillselect(data) {
  data.message.forEach(seccion => {
    if(!surveys.includes(seccion.id)){
      $("#selectEncuesta").append(
        `<option value="${seccion.id}">${seccion.nombre}</option>`
      );
      surveys.push(seccion.id);
    }
  });
}

function descargarReporte(){
    $.ajax({
      url: serverUri + "/v1/resultsgestion/" + $("#selectEncuesta option:selected").val(),
      method: "GET",
      async: true,
      crossDomain: true,
      headers: {
        "content-type": "application/json",
        "cache-control": "no-cache"
      },
      processData: false,
      success: function(data) {
        console.log(data.message);
        JSONToCSVConvertor(data.message,"Reporte",true);
    }  
  });
}

function limpiaEmpleado(){
  if(typeof $("#empleado").val() !== 'undefined'){
  $.blockUI({
      message: "<h1>Un Momento....</h1>",
      css: blockUiCssOptions
    });
  $.ajax({
    url: serverUri + "/v1/clean/survey/" + $("#empleado").val(),
    method: "POST",
    async: true,
    crossDomain: true,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-cache"
    },
    processData: false,
    success: function(data) {
      $.unblockUI();
      swal(
        'Listo',
        'Puede volver a contestar',
        'success'
      )
  }  
  });
}
}

function getAnswers(){
  if(typeof $("#empleado").val() !== 'undefined'){
  $.blockUI({
      message: "<h1>Un Momento....</h1>",
      css: blockUiCssOptions
    });
  $.ajax({
    url: serverUri + "/v1/answers/" + $("#empleado").val(),
    method: "GET",
    async: true,
    crossDomain: true,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-cache"
    },
    processData: false,
    success: function(data) {
      $.unblockUI();
      JSONToCSVConvertor(data.message,"Respuestas",true);
  }  
  });
}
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