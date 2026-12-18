function searchKeyPress(e)
{    
    e = e || window.event;
    if (e.keyCode == 13)
    {
        document.getElementById('btnSearch').click();
        return false;
    }
    return true;
}

$(document).ready(function() {
    $('#ibnoempleado').focus();
});

function searchModal(){    
    swal({
    title: 'Buscar Empleado',
    input: 'text',  
    inputPlaceholder: 'Numero de Empleado',
    width: 400,
    confirmButtonText: 'Buscar',
    showLoaderOnConfirm: true,
    showCloseButton: true,        
    showConfirmButton: true,    
    showCancelButton: false,
    preConfirm: function (text) {
        return new Promise(function (resolve, reject) {
        var rol = Cookies.get("rolAppGsi");		
		if(rol === 'null') 
            {swal({
                title: 'Usuario Sin Permisos.',
                type: 'warning'
            }); 
            return;
        }		        	       
        if (text !== "") {
            $.ajax({
                url: serverUri + '/v1/usuario/' + text,
                method: 'GET',     
                crossDomain: true,           
                success: function (result, statusText, xhr) {                  
                    if(xhr.status != 204){  
                        swal.queue([{
                            title: 'Usuario',
                            html:
                                '<div class="row">'+
                                '    <div class="form-group col-md-4">'+
                                '        <label>No. Empleado</label>'+
                                '        <div class="input-group input-icon right">'+
                                '            <span class="input-group-addon">'+
                                '                <i class="fa fa-barcode font-blue"></i>'+
                                '            </span>'+
                                '            <input id="bnoempleado" class="input-error form-control">'+
                                '        </div>'+
                                '    </div>'+
                                '    <div class="form-group">'+
                                '        <div class="col-md-offset-4 col-md-4">'+
                                '            <div class="mt-checkbox-inline">'+
                                '                <label class="mt-checkbox">'+
                                '                    <input data-toggle="toggle" type="checkbox" id="bactivo" disabled>'+
                                '                </label>'+
                                '            </div>'+                                
                                '        </div>'+
                                '    </div>'+
                                '</div>'+
                                '<div class="row">'+
                                '    <div class="form-group col-md-4">'+
                                '        <label>Empresa</label>'+
                                '        <div class="input-group input-icon right">'+
                                '            <span class="input-group-addon">'+
                                '                <i class="fa fa-building font-blue"></i>'+
                                '            </span>'+
                                '            <input id="bempresa" class="input-error form-control">'+
                                '        </div>'+
                                '    </div>'+
                                '    <div class="form-group col-md-4">'+
                                '        <label>Sucursal</label>'+
                                '        <div class="input-group input-icon right">'+
                                '            <span class="input-group-addon">'+
                                '                <i class="fa fa-building font-blue"></i>'+
                                '            </span>'+
                                '            <input id="bsucursal" class="input-error form-control">'+
                                '        </div>'+
                                '    </div>'+
                                '   <div class="form-group col-md-4">'+
                                '       <label>Teléfono</label>'+
                                '       <div class="input-group input-icon right">'+
                                '           <span class="input-group-addon">'+
                                '               <i class="fa fa-phone font-blue"></i>'+
                                '           </span>'+
                                '           <input id="btelefono" class="input-error form-control">'+
                                '       </div>'+
                                '   </div>'+
                                '</div>'+
                                '<div class="row">'+
                                '    <div class="form-group col-md-4">'+
                                '        <label>Nombre</label>'+
                                '        <div class="input-group input-icon right">'+
                                '            <span class="input-group-addon">'+
                                '                <i class="fa fa-user font-blue"></i>'+
                                '            </span>'+
                                '            <input id="bnombre" class="input-error form-control">'+
                                '        </div>'+
                                '    </div>'+
                                '    <div class="form-group col-md-4">'+
                                '        <label>Apellido Paterno</label>'+
                                '        <div class="input-group input-icon right">'+
                                '            <span class="input-group-addon">'+
                                '                <i class="fa fa-user font-blue"></i>'+
                                '            </span>'+
                                '            <input id="bapaterno" class="input-error form-control">'+
                                '        </div>'+
                                '    </div>'+
                                '    <div class="form-group col-md-4">'+
                                '        <label>Apellido Materno</label>'+
                                '        <div class="input-group input-icon right">'+
                                '            <span class="input-group-addon">'+
                                '                <i class="fa fa-user font-blue"></i>'+
                                '            </span>'+
                                '            <input id="bamaterno" class="input-error form-control">'+
                                '        </div>'+
                                '    </div>'+
                                '</div>'+
                                '<div class="modal-footer">'+
                                '<a href="javascript:;" class="btn default btn-lg red-thunderbird" onclick="resetModal()"> Reset Password </a>'+
                                '<a href="javascript:;" class="btn default btn-lg blue " onclick="enableEdit();"><i class="fa fa-pencil"></i></a>'+
                                '<a href="javascript:;" id="bupdate" class="btn btn-lg green" onclick="update();"><i class="fa fa-floppy-o"></i></a>'+
                                '</div>'                                
                                ,
                                showCloseButton: true,        
                                showConfirmButton: false,    
                                showCancelButton: false,                                
                                width: 1000,
                                confirmButtonText: 'Guardar',
                                cancelButtonText: 'Cancelar',
                                cancelButtonColor: '#d33',
                                allowOutsideClick: false
                        }]).catch(swal.noop);
                        $('#bupdate').hide();
                        if (result.Estatus === 1)
                            document.getElementById("bactivo").checked = true;
                        else
                            document.getElementById("bactivo").checked = false;
                        $("#bactivo").bootstrapToggle({
                            on: 'Activo',
                            off: 'Inactivo',
                            onstyle: "success",
                            offstyle: "danger",
                            size: "large",
                            width: 150
                        });
                        document.getElementById("bnoempleado").disabled = true;
                        document.getElementById("bempresa").disabled = true;
                        document.getElementById("bsucursal").disabled = true;
                        document.getElementById("bnombre").disabled = true;
                        document.getElementById("btelefono").disabled = true;
                        document.getElementById("bapaterno").disabled = true;
                        document.getElementById("bamaterno").disabled = true;
                        document.getElementById("bactivo").disabled = true;
                        $('#bnoempleado').val(result.NumeroEmpleado);
                        $('#bempresa').val(result.Sociedad);
                        $('#bsucursal').val(result.Division);
                        $('#bnombre').val(result.Nombre);
                        $('#btelefono').val(result.Telefono);
                        $('#bapaterno').val(result.ApellidoPaterno);
                        $('#bamaterno').val(result.ApellidoMaterno); 
                    } 
                    if (xhr.status === 204) {
                        reject("No se encontraron registros para el No. de Empleado " + text);
                    }
                },
                error: function (result) {
                    reject("Ocurrio un problema. Intente mas tarde.");
                }
            });
        } else {
            reject("Introduzca No. de Empleado Valido.");
        }
        })
    },
    allowOutsideClick: false
    }).catch(swal.noop);    
}

function addModal() {
    var rol = Cookies.get("rolAppGsi");	

    if(rol === 'null') {
        swal({
            title: 'Usuario Sin Permisos.',
            type: 'warning',
            allowOutsideClick: false
        }).catch(swal.noop); 
        return;
    }
        
    if (rol === "Gerente"){
        var empresa = Cookies.get("empresaAppGsi");
        
    }
    if (rol === "Supervisor"){
        var empresa = Cookies.get("empresaAppGsi");
        var sucursal = Cookies.get("sucursalAppGsi");
    }		 
    swal.queue([{
        title: 'Nuevo Usuario',
        html:
            '  <div class="row">'+
            '     <div class="form-group col-md-4">'+
            '         <label>No. Empleado</label>'+
            '         <div class="input-group input-icon right">'+
            '             <span class="input-group-addon">'+
            '                 <i class="fa fa-barcode font-blue"></i>'+
            '             </span>'+
            '             <input id="nnoempleado" class="input-error form-control" type="text">'+
            '         </div>'+
            '     </div>'+
            ' </div>'+
            ' <div class="row">'+
            '     <div class="form-group col-md-4">'+
            '         <label>Empresa</label>'+
            '         <div class="input-group input-icon right">'+
            '             <span class="input-group-addon">'+
            '                 <i class="fa fa-building font-blue"></i>'+
            '             </span>'+
            '             <input id="nempresa" class="input-error form-control" type="text">'+
            '         </div>'+
            '     </div>'+
            '     <div class="form-group col-md-4">'+
            '         <label>Sucursal</label>'+
            '         <div class="input-group input-icon right">'+
            '             <span class="input-group-addon">'+
            '                 <i class="fa fa-building font-blue"></i>'+
            '             </span>'+
            '             <input id="nsucursal" class="input-error form-control" type="text">'+
            '         </div>'+
            '     </div>'+
            ' </div>'+
            ' <div class="row">'+
            '     <div class="form-group col-md-4">'+
            '         <label>Nombre</label>'+
            '         <div class="input-group input-icon right">'+
            '             <span class="input-group-addon">'+
            '                 <i class="fa fa-user font-blue"></i>'+
            '             </span>'+
            '             <input id="nnombre" class="input-error form-control" type="text">'+
            '         </div>'+
            '     </div>'+
            '     <div class="form-group col-md-4">'+
            '         <label>Apellido Paterno</label>'+
            '         <div class="input-group input-icon right">'+
            '             <span class="input-group-addon">'+
            '                 <i class="fa fa-user font-blue"></i>'+
            '             </span>'+
            '             <input id="napaterno" class="input-error form-control" type="text">'+
            '         </div>'+
            '     </div>'+
            '     <div class="form-group col-md-4">'+
            '         <label>Apellido Materno</label>'+
            '         <div class="input-group input-icon right">'+
            '             <span class="input-group-addon">'+
            '                 <i class="fa fa-user font-blue"></i>'+
            '             </span>'+
            '             <input id="namaterno" class="input-error form-control" type="text">'+
            '         </div>'+
            '     </div>'+
            ' </div>',
        showCloseButton: true,        
        showConfirmButton: true,    
        showCancelButton: false,
        showLoaderOnConfirm: true,
        width: 1000,
        confirmButtonText: 'Guardar',
        cancelButtonText: 'Cancelar',
        cancelButtonColor: '#d33',
        allowOutsideClick: false,
        preConfirm: function () {
            return new Promise(function (resolve, reject) {
                if($('#nnoempleado').val() != "" &&  $('#nempresa').val() != "" &&  $('#nsucursal').val() != ""
                &&  $('#nnombre').val() != "" &&  $('#napaterno').val() != "" && $('#namaterno').val() != "" ) {
                var modelo = JSON.stringify({
                    "numeroEmpleado": $('#nnoempleado').val(),
                    "sociedad": $('#nempresa').val(),
                    "division": $('#nsucursal').val(),
                    "nombre": $('#nnombre').val(),
                    "apellidoPaterno": $('#napaterno').val(),
                    "apellidoMaterno": $('#namaterno').val()
                });  

                $.ajax({
                    url: serverUri +  '/v1/usuario',
                    async: true,
                    crossDomain: true,
                    method: "POST",
                    headers: {
                        "content-type": "application/json",
                        "cache-control": "no-cache",
                        "postman-token": "ef9901ec-007c-1246-eeca-2258b6d33197"
                    },
                    processData: false,                
                    data: modelo,
                    success: function (result) {                    
                            swal({
                                title: result.message,
                                type: 'success',
                                allowOutsideClick: false
                            }).catch(swal.noop);                    
                    },
                    error: function () { 
                        reject("Ya existe el Usuario");
                    }
                }); 
                
                } else {
                    reject("Es Necesario Llenar Todos los Campo.");
                }       
            })
        }
    }]).catch(swal.noop);
    $('#nempresa').val(empresa);
    $('#nsucursal').val(sucursal);
    if($('#nsucursal').val() != '' ) {$('#nsucursal').prop("readonly", true);}
    if($('#nempresa').val() != '' ) {$('#nempresa').prop("readonly", true);}
}

function resetModal() {
    console.log(serverUri + '/v1/usuario?noEmpleado=' + $('#bnoempleado').val());
    $.ajax({
            url: serverUri + '/v1/usuario?noEmpleado=' + $('#bnoempleado').val(),
            method: 'DELETE',
            crossDomain: true,
            success: function (result) {          
                swal({
                    title: result.message,
                    type: 'success',
                    allowOutsideClick: false                                
                }).catch(swal.noop);
            },
            error: function () {
                swal({
                title: "Ocurrio un Problema. Vuelva a Intetarlo mas Tarde.",
                type: 'error',
                allowOutsideClick: false
            }).catch(swal.noop);
            }
        });
}

function save() {
        if($('#nnoempleado').val() != "" &&  $('#nempresa').val() != "" &&  $('#nsucursal').val() != ""
            &&  $('#nnombre').val() != "" &&  $('#napaterno').val() != "" && $('#namaterno').val() != "" ){
        var modelo = JSON.stringify({
            "numeroEmpleado": $('#nnoempleado').val(),
            "sociedad": $('#nempresa').val(),
            "division": $('#nsucursal').val(),
            "nombre": $('#nnombre').val(),
            "apellidoPaterno": $('#napaterno').val(),
            "apellidoMaterno": $('#namaterno').val()
        });                    
        $.ajax({
            url: serverUri +  '/v1/usuario',
            async: true,
            crossDomain: true,
            method: "POST",
            headers: {
                "content-type": "application/json",
                "cache-control": "no-cache",
                "postman-token": "ef9901ec-007c-1246-eeca-2258b6d33197"
            },
            processData: false,                
            data: modelo,
            success: function (result) {                    
                    swal({
                        title: result.message,
                        type: 'success',
                        allowOutsideClick: false
                    }).catch(swal.noop);                    
            },
            error: function (result) {                    
                swal({
                        title: "Ya existe el Usuario",
                        type: 'error',
                        allowOutsideClick: false
                    }).catch(swal.noop);
            }
        }); 
        }else{
            swal({
                title: "Es Necesario Llenar Todos los Campos.",
                type: 'error',
                allowOutsideClick: false
            }).catch(swal.noop);
        }       
}    

function enableEdit() {
    $('#bupdate').show();
    var rol = Cookies.get("rolAppGsi");	
    if (rol === "Gerente"){
        document.getElementById("bsucursal").disabled = false;
    } 
    document.getElementById("bnoempleado").disabled = false;                
    document.getElementById("bnombre").disabled = false;
    document.getElementById("bapaterno").disabled = false;
    document.getElementById("bamaterno").disabled = false;
    document.getElementById("bactivo").disabled = false;
    document.getElementById("btelefono").disabled = false;
}

function update() {        
    var check = 0;
    if (document.getElementById('bactivo').checked == true)
        check = 1;
    if (document.getElementById('bactivo').checked == false)
        check = 0; 
    var modelo = JSON.stringify({
            "sociedad": $('#bempresa').val(),
            "division": $('#bsucursal').val(),
            "nombre": $('#bnombre').val(),
            "apellidoPaterno": $('#bapaterno').val(),
            "apellidoMaterno": $('#bamaterno').val(),
            "telefono": $('#btelefono').val(),
            "estatus": check.toString(),
        });           
    $.ajax({
        url: serverUri + '/v1/usuario/' + $('#bnoempleado').val(),
        async: true,
        crossDomain: true,  
        method: "PUT",
        headers: {
            "content-type": "application/json",
            "cache-control": "no-cache",
            "postman-token": "83a3c8f3-1ab8-453e-29a2-f8d9a6756d48"
        },
        processData: false,
        data: modelo,
        success: function (result) {
            swal({
                title: result.message,
                type: 'success',
                allowOutsideClick: false
            }).catch(swal.noop);
        },
        error: function () {
            swal({
                title: "Ocurrio un Problema. Verifique su informacion.",
                type: 'error',
                allowOutsideClick: false
            }).catch(swal.noop);
        }
    });
}

function massiveModal(){
    var rol = Cookies.get("rolAppGsi");	
    if(rol !== 'Administrador') 
            {swal({
                title: 'Usuario Sin Permisos',
                type: 'warning'
            }); 
            return;
        }
    swal({
        title: 'Carga Masiva de Usuarios',
        input: 'file',
        inputAttributes: {
        accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        },
        showCloseButton: true,        
        showConfirmButton: true,    
        showCancelButton: false,
        showLoaderOnConfirm: true,        
        confirmButtonText: 'Cargar',
        cancelButtonText: 'Cancelar',
        cancelButtonColor: '#eaeaea',
        allowOutsideClick: false
    }).then(function (file) {
        var reader = new FileReader();

        reader.onload = function(e) {
            var data = e.target.result; 
            var workbook = XLSX.read(data, {type: 'binary'});
            var sheet_name_list = workbook.SheetNames; 

            sheet_name_list.forEach(function(y) { /* iterate through sheets */
                var worksheet = workbook.Sheets[y];
                var worksheetarr = getRows(worksheet); 

                var numeroEmpleado,nombre,apellidoPaterno,apellidoMaterno,sociedad,division,telefono;

                var array = [];
                worksheetarr.forEach(function(element){
                    numeroEmpleado = element[0];
                    nombre = element[1];
                    apellidoPaterno = element[2];
                    apellidoMaterno = element[3];
                    sociedad = element[4];
                    division = element[5];
                    telefono = element[6];

                    var model = {
                        "numeroEmpleado"    : numeroEmpleado.toString(),
                        "sociedad"          : sociedad || '',
                        "division"          : division || '',
                        "nombre"            : nombre || '',
                        "apellidoPaterno"   : apellidoPaterno || '',
                        "apellidoMaterno"   : apellidoMaterno || '',
                        "telefono"          : telefono || 'no disp'
                    };  

                    //console.log(model);
                    array.push(model);
                });
                //postArray(JSON.stringify(array));
                postArray(array);
            }); 
        }       
        reader.readAsBinaryString(file);

    }).catch(swal.noop); 

    function getRows(sheet) {
        var result = [];
        var row;
        var rowNum;
        var colNum;
        var range = XLSX.utils.decode_range(sheet['!ref']);
        for(rowNum = range.s.r; rowNum <= range.e.r; rowNum++){
            row = [];
            for(colNum=range.s.c; colNum<=range.e.c; colNum++){
                var nextCell = sheet[XLSX.utils.encode_cell({r: rowNum, c: colNum})];
                if( typeof nextCell === 'undefined' ){
                    row.push(void 0);
                } else row.push(nextCell.w);
            }
            //console.log(row);
            result.push(row);
        }
        return result;
    }
}

function postArray(array) {
    console.log(array.length);

    $.blockUI({
        message : '<h1>Cargando datos....</h1><br><h3>Esto puede tardar algunos minutos, no cierres tu explorador</h3><br><h5 id="blockMsg">Guardando...</h5><br><h5 id="blockPrg">0% Completado</h5>',
        css     : blockUiCssOptions
      });

    let count = 0;
    let records = 0;
    let errors = 0;
    let progress = 0;

    for(var i = 0 ; i < array.length ; i++) {

        var item = JSON.stringify(array[i]);

        $.ajax({
            url: serverUri +  '/v1/usuario/',
            async: true,
            crossDomain: true,
            method: "POST",
            headers: {
                "content-type": "application/json",
                "cache-control": "no-cache"
            },
            processData: false,                
            data: item,
            success: function (result) { 
                console.log(result.message);

                $('#blockMsg').text(result.message);

                check(1, 0);
            },
            error: function (result) {                    
                console.log('Error: ' + result.status);

                $('#blockMsg').text('Guardando...');

                if (result.status === 400) {
                    swal({
                        title: "Error al cargar los datos",
                        text: "Verifica que el formato del documento que estas cargando sea el requerido para guardar los datos",
                        type: 'error',
                        allowOutsideClick: false
                    }).catch(swal.noop);
                    $.unblockUI();
                    
                } else {
                    check(0, 1);   
                }
            }
        }); 

        function check(r, e) {

            records += r;
            errors += e;
            count++;

            progress = ((100 * count) / array.length).toFixed(0);
            $('#blockPrg').text(progress + "% Completado.");

            if(count === array.length) {
                $.unblockUI();
                swal({
                    title: "Carga finalizada con éxito",
                    text: array.length + " procesados, " + records + " guardados, " + errors + " ya existian en la base de datos",
                    type: 'success',
                    allowOutsideClick: false
                }).catch(swal.noop);

                location.reload();
            }
        }
    }
}

function descargarReporte(){
      $.ajax({
        url: serverUri + "/v1/reportes/validacion",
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

  function descargarReporteS(){
    $.ajax({
      url: serverUri + "/v1/reportes/sesiones",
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