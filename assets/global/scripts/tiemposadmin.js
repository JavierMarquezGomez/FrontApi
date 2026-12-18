$( document ).ready(function() {
  $('#fechaI').datetimepicker();
  $('#fechaF').datetimepicker();
});

function save(){  
  console.log(document.getElementById("fechainicial").value);
  console.log(document.getElementById("fechafinal").value);
    $.ajax({
        url: serverUri + '/v1/tiemposcentral/registropermiso',
        method: 'POST',
        headers: {
            "content-type": "application/json",
          },
        data: JSON.stringify({
            admin: Cookies.get('empleadoContinency'),
            empleado: document.getElementById("bnoempleado").value,
            fechai: document.getElementById("fechainicial").value,
            fechaf: document.getElementById("fechafinal").value,
          }),            
        success: function (result, statusText, xhr) {     
            if (xhr.status === 204) {
                swal(
                    'Opps..',
                    xhr.status + ' - Usuario inactivo',
                    'error'
                  )
            }else if(xhr.status === 200){
                swal(
                    'Listo..',
                    xhr.status + ' - Registro guardado',
                    'success'
                  )
                document.getElementById("fechainicial").value = "";
                document.getElementById("fechafinal").value = "";
            }else if(xhr.status === 202){
                swal
                .queue([
                  {
                    title: "Error",
                    html:
                      '<div class="row">' +
                      '	<div class="form-group col-md-12">' +
                      '		<textarea id="sugerenciaRespuesta" class="form-control" rows="4" cols="20" disabled>'+
                      '    Este usuario ya tiene un registro asignado este dia, el registro fue hecho por el usuario con numero de empleado: '+ result.permisos[0].AdminPermiso +
                      '   </textarea>' +
                      "	</div>" +
                      "</div>" +
                      '<div class="modal-footer">' +
                      `	<a href="javascript:;" class="btn btn-lg red" onclick="borrarRegistro();"${result.permisos[0].AdminPermiso === Cookies.get('empleadoContinency') ? '' : 'disabled' }>Eliminar Registro</a>` +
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
        },
        error: function (result) {
            swal(
                'Opps..',
                xhr.status + ' - Ocurrio un problema',
                'error'
              )
        }
    });
}

function searchEmpleado(){
    $.ajax({
        url: serverUri + '/v1/contingency/checausuario?noEmpleado=' + document.getElementById("bnoempleado").value,
        method: 'GET',                
        success: function (result, statusText, xhr) { 
            console.log(result);    
            if(xhr.status != 401){  
                document.getElementById("fechainicial").disabled = false;
                document.getElementById("fechafinal").disabled = false;
                $('#bnombre').val(result.Nombre);
                $('#bapaterno').val(result.ApellidoP);
                $('#bamaterno').val(result.ApellidoM);
            } 
            if (xhr.status === 401) {
                swal(
                    'Opps..',
                    xhr.status + ' - Usuario inactivo',
                    'error'
                  )
            }
        },
        error: function (result) {
            swal(
                'Opps..',
                xhr.status + ' - Ocurrio un problema',
                'error'
              )
        }
    });
}

function borrarRegistro(){
  $.ajax({
    url: serverUri + '/v1/contingency/eliminaregistro',
    method: 'DELETE',  
    async: true,
    crossDomain: true,
    data: JSON.stringify({
      admin: Cookies.get('empleadoContinency'),
      empleado: document.getElementById("bnoempleado").value,
      fecha: document.getElementById("fechatext").value,
      horario: '1'
    }),
    headers: {
      "content-type": "application/json",
      "cache-control": "no-cache"
    },            
    success: function(result, statusText, xhr) { 
      swal(
        'Listo..',
                xhr.status + ' - Registro eliminado',
                'success'
      );  
    },
    error: function (result) {
      console.log(result);
    }
  });
}

function reporteAsignaciones(){
  $.ajax({
    url: serverUri + '/v1/tiemposcentral/reportes/asignaciones',
    method: 'GET',  
    async: true,
    crossDomain: true,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-cache"
    },            
    success: function(data) { 
      JSONToCSVConvertor(data,"Asignaciones",true);   
    },
    error: function (result) {
      console.log(result);
    }
  });
}

function reporteEntrada(){
    $.ajax({
      url: serverUri + "/v1/tiemposcentral/reportes/entradas",
      method: "GET",
      async: true,
      crossDomain: true,
      headers: {
        "content-type": "application/json",
        "cache-control": "no-cache"
      },
      processData: false,
      success: function(data) {
        JSONToCSVConvertor(data,"Entradas",true);
      },
      error: function (result) {
        swal(
            'Opps..',
            xhr.status + result,
            'error'
          )
      }  
  });
}

function reporteSalidas(){
    $.ajax({
      url: serverUri + "/v1/tiemposcentral/reportes/salidas",
      method: "GET",
      async: true,
      crossDomain: true,
      headers: {
        "content-type": "application/json",
        "cache-control": "no-cache"
      },
      processData: false,
      success: function(data) {
        JSONToCSVConvertor(data,"Salidas",true);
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
    a.download = "reporte02.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  
    // //Initialize file format you want csv or xls
    // var uri = 'data:text/csv;charset=utf-8,' + escape(CSV);
  
    // // Now the little tricky part.
    // // you can use either>> window.open(uri);
    // // but this will not work in some browsers
    // // or you will not get the correct file extension    
  
    // //this trick will generate a temp <a /> tag
    // var link = document.createElement("a");
    // link.href = uri;
  
    // //set the visibility hidden so it will not effect on your web-layout
    // link.style = "visibility:hidden";
    // link.download = fileName + ".xls";
  
    // //this part will append the anchor tag and remove it after automatic click
    // document.body.appendChild(link);
    // link.click();
    // document.body.removeChild(link);
}