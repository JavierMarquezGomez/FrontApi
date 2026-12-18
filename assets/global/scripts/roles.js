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
    $('#noempleado').focus();
});

function searchEmpleado() {

    let empleado = $("#inputNoEmpleado").val();

    $.blockUI({
        message : "<h1>Buscando empleado....</h1>",
        css     : blockUiCssOptions
      });

    $.ajax({
        url: serverUri + '/v1/usuario/' + empleado + '/rol',
        method: "GET",
        crossDomain: true,
        headers: {
            "cache-control": "no-cache"
        },
        success: function (result,statusText,xhr) {
            $.unblockUI();
            
            $("#inputNoEmpleado").val("");
            $("#rolContent").show();
            $("#footer").show();
            showTable(result.rol);

            $("#noempleado").val(result.numeroEmpleado);
            $("#nombreempleado").val(result.nombre + ' ' + result.apellidoPaterno + ' ' + result.apellidoMaterno);
            $("#empresa").val(result.sociedad);

            $("#sucTableTitle").text('Sucursales asignadas a: ' + result.nombre + ' ' + result.apellidoPaterno + ' ' + result.apellidoMaterno + ' ' + result.numeroEmpleado);

            if(result.rol === null){
                document.getElementById("srol").selectedIndex = "0";
            }
            if(result.rol === 'Administrador'){
                document.getElementById("srol").selectedIndex = "1";
            }
            if(result.rol === 'AdministradorGSI'){
                document.getElementById("srol").selectedIndex = "2";
            }
            if(result.rol === 'Gerente'){
                document.getElementById("srol").selectedIndex = "3";
            }
            if(result.rol === 'Supervisor'){
                document.getElementById("srol").selectedIndex = "4";                            
            }
            if(result.rol === 'Buzon'){
                document.getElementById("srol").selectedIndex = "5";                            
            }

            $('#brol').val(result.rol);

            getEmpresas();
            getSucursales();
            getEncargadoSucursales();

        },
        error: function (result) {
            $.unblockUI();
            reject("Ocurrio un problema. Intente mas tarde.");
        }

    })

}

function showTable(rol) {

    if(rol === "Supervisor") {
        $("#supervisorContent").show();
    } else {
        $("#supervisorContent").hide();
    }

}

function getEncargadoSucursales() {

    let encargado = $("#noempleado").val();

    $.ajax({
        url: serverUri + "/v1/encargado/sucursal/" + encargado,
        method: "GET",
        async: true,
        crossDomain: true,
        processData: false,
        headers: {
            "content-type": "application/json",
            "cache-control": "no-cache"
        },
        success: function(data, statusText, xhr) {
            renderTableSucursales(data);
        },
        error: function() {
            swal({
              title: "Ocurrio un problema al buscar las sucursales",
              type: "error",
              allowOutsideClick: false
            }).catch(swal.noop);
          }
    });
}

function renderTableSucursales(data) {
    $("#tableSucursales tbody tr").remove();

    var sucursales = [];

    if(data.length > 0) {
        data.forEach(element => {
            sucursales.push([
                element.id,
                element.NumeroEmpleado,
                element.NombreEmpleado,
                element.Empresa,
                element.Sucursal,
                element.ClaveSucursal
            ]);
        });
    }

    if($.fn.dataTable.isDataTable("#tableSucursales")) {
        $("#tableSucursales")
        .DataTable()
        .clear()
        .rows.add(sucursales)
        .draw();
        tsucursales;
    } else {

        var tsucursales = $("#tableSucursales").DataTable({
            language: {
                url:
                "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
            },
            data: sucursales,
            pageLength: 10,
            deferRender: true,
            columnDefs: [
                {
                    targets: -1,
                    defaultContent:
                        '<a href="javascript:;" class="btn default red" id="delete"><i class="fa fa-trash-o"></i></a>' 
                },
                {
                    targets: [0],
                    visible: false
                },
                {
                    targets: [1],
                    visible: false
                },
                {
                    targets: [2],
                    visible: false
                },
                {
                    targets: [3],
                    autoWidth: true
                },
                {
                    targets: [4],
                    autoWidth: true
                },
                {
                    targets: [5],
                    visible: false
                }
            ]
        });
    }

    $("#tableSucursales tbody").on("click", "a", function() {
        var data = tsucursales.row($(this).parents("tr")).data();
        deleteSucursal(data[5]);
    })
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
          $("#empresas").append(
            `<option value="${empresa.Sociedad}">${empresa.NombreEmpresa}</option>`
          );
        });
        document.getElementById("empresas").value = Cookies.get('empresaAppGsi');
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

function getSucursales() {
    $("#sucursales").empty();

    let sociedad = $("#empresas").val() !== null ? $("#empresas option:selected").val() : Cookies.get('empresaAppGsi');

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
                $("#sucursales").append(
                    `<option value="${element.Clave}">${element.Sucursal}</option>`
                );
            });

            isAssigned();
        },
        error: function() {
            swal({
              title: "Ocurrio un problema al buscar las sucursales",
              type: "error",
              allowOutsideClick: false
            }).catch(swal.noop);
          }
    });

}

function isAssigned() {
    $("#semaforo").hide();
    $("#isAsignada").hide();
    let division = $("#sucursales").val();

    $.ajax({
        url: serverUri + '/v1/division/asignada?division=' + division,
        async: true,
        crossDomain: true,
        method: "GET",
        headers: {
            "content-type": "application/json",
        },
        processData: false,
        statusCode: {
            200: function () {
                console.log("200 - Success");
                $("#semaforo").show()
                $("#semaforo").attr("src","/assets/global/img/if_Ball Red.png");
            },
            204: function () {
                console.log("204 - No Content");
                $("#semaforo").show()
                $("#semaforo").attr("src","/assets/global/img/if_Ball Green.png");
            }
        }
    })
}

function addSucursal() {

    var modelo = JSON.stringify({
        "numeroEmpleado": $("#noempleado").val(),
        "division"      : $("#sucursales option:selected").text(),
        "claveDivision" : $("#sucursales").val(),
        "empresa"       : $("#empresas option:selected").text(),
        "claveEmpresa"  : $("#empresas").val(),
        "nombre"        : $("#nombreempleado").val()
    });

    $.ajax({
        url: serverUri + "/v1/encargado/sucursal",
        async: true,
        crossDomain: true,
        method: "POST",
        headers: {
            "content-type": "application/json",
            "cache-control": "no-cache",
        },
        processData: false,
        data: modelo,
        success: function (result) {
            swal({
                title: result.message,
                type: 'success',
                allowOutsideClick: false
            })
            .then(function() {
                getEncargadoSucursales(); 
                isAssigned();
            })
            .catch(swal.noop); 
            
        },
        error: function (result) {                    
            swal({
                    title: "Error al guardar Sucursal",
                    type: 'error',
                    allowOutsideClick: false
                }).catch(swal.noop);
        }
    })
}

function deleteSucursal(sucursal) {
    console.log(serverUri + "/v1/encargado/sucursal?sucursal=" + sucursal + "&empleado=" + $("#noempleado").val());
    $.ajax({
        url: serverUri + "/v1/encargado/sucursal?sucursal=" + sucursal + "&empleado=" + $("#noempleado").val(),
        async: true,
        crossDomain: true,
        method: "DELETE",
        headers: {
            "content-type": "application/json",
            "cache-control": "no-cache",
        },
        processData: false,
        success: function(result) {
            swal({
                title: result.message,
                type: 'success',
                allowOutsideClick: false
            })
            .then(function() {
                getEncargadoSucursales(); 
            })
            .catch(swal.noop); 

            isAssigned();
        },
        error: function (result) {                    
            swal({
                    title: "Error al eliminar Sucursal",
                    type: 'error',
                    allowOutsideClick: false
                }).catch(swal.noop);
        }
    });
}

function update() {  

    let test = $('#brol').val();
    console.log("test: " + test);

	if($('#brol').val() === ''){
        $.ajax({
            url: serverUri + '/v1/usuario/'+ $('#noempleado').val() +'/rol/' + $('#srol').val(),
            async: true,
            crossDomain: true,
            method: 'POST',
           headers: {
                "content-type": "application/json",
                "cache-control": "no-cache",
                "postman-token": "402f4496-349b-828e-54f5-9f4796369b12"
            },
            processData: false,
            success: function (result) {                
                swal({
                    title: result.message,
                    type: 'success',
                    allowOutsideClick: false
                }).catch(swal.noop);
            },
            error: function () {
                swal({
                    title: "Ocurrio un problema verifique su informacion.",
                    type: 'error',
                    allowOutsideClick: false
                }).then(function() {
                    $("#rolContent").hide();
                    $("#footer").hide();
                    $("#supervisorContent").hide();
                }).catch(swal.noop);
            }
        });
    } else {
        if($('#srol').val() === 'Ninguno'){
            $.ajax({
                    url: serverUri + '/v1/usuario/'+ $('#noempleado').val() +'/rol/' + $('#brol').val(),
                    method: 'DELETE',
                    crossDomain: true,
                    headers: {
                        "cache-control": "no-cache"
                    },
                    success: function (result) {
                        swal({
                            title: result.message,
                            type: 'success',
                            allowOutsideClick: false
                        }).then(function() {
                            $("#rolContent").hide();
                            $("#footer").hide();
                            $("#supervisorContent").hide();
                        }).catch(swal.noop);
                    },
                    error: function () {
                        swal({
                            title: "Ocurrio un problema verifique su informacion.",
                            type: 'error',
                            allowOutsideClick: false
                        }).catch(swal.noop);
                    }
                });  
        }else{
            $.ajax({
                    url: serverUri + '/v1/usuario/'+ $('#noempleado').val() +'/rol/' + $('#srol').val(),
                    async: true,
                    crossDomain: true,
                    method: 'PUT',
                    headers: {
                        "content-type": "application/json",
                        "cache-control": "no-cache"                        
                    },
                    processData: false,
                    success: function (result) {
                        swal({
                            title: result.message,
                            type: 'success',
                            allowOutsideClick: false
                        }).then(function() {
                            $("#rolContent").hide();
                            $("#footer").hide();
                            $("#supervisorContent").hide();
                        }).catch(swal.noop);
                    },
                    error: function () {                        
                        swal({
                            title: "Ocurrio un problema verifique su informacion.",
                            type: 'error',
                            allowOutsideClick: false
                        }).catch(swal.noop);
                    }
                });  
        }
    }
}

function addEstabilizador() {
    $.ajax({
        url: serverUri + "/v1/encargado/incidencias?empleado=" + $("#noempleado").val(),
        method: "GET",
        crossDomain: true,
        success: function(result,statusText,xhr) {
            let asignadas = result.tipos;
            let checkboxes = 
            '<div class="col-md-4">'+
            '   <div class="row">' +
            '   <div class="pull-left">' +          
            '     <input type="checkbox" value="1" id="caja" '; 
            asignadas.includes(1) ?  checkboxes += 'checked' : checkboxes += ''; 
            checkboxes += '>' +
            '     <label for="caja">Caja de Ahorro</label>' +
            '   </div>' +
            '   </div>' +
            '   <div class="row">' +
            '   <div class="pull-left">' +
            '    <input type="checkbox" value="2" id="inci" '; 
            asignadas.includes(2) ? checkboxes += 'checked' : checkboxes += '';
            checkboxes += '>' +
            '    <label for="incidencias">Incidencias</label>' +          
            '   </div>' +
            '   </div>' +
            '   <div class="row">' +
            '   <div class="pull-left">' +
            '    <input type="checkbox" value="3" id="info" ';
            asignadas.includes(3) ? checkboxes += 'checked' : checkboxes += '';
            checkboxes += '>' +
            '    <label for="infonavit">Infonavit</label>' +          
            '   </div>' +
            '   </div>' +
            '   <div class="row">' +
            '   <div class="pull-left">' +          
            '    <input type="checkbox" value="4" id="fona" '; 
            asignadas.includes(4) ? checkboxes += 'checked' :  checkboxes += '';
            checkboxes += '>' +
            '    <label for="infonacot">Infonacot</label>' +
            '   </div>' +
            '   </div>' +
            ' </div>' +          
            ' <div class="col-md-4">' +
            '   <div class="row">' +
            '   <div class="pull-left">' +          
            '    <input type="checkbox" value="5" id="penc" ';
            asignadas.includes(5) ? checkboxes += 'checked' : checkboxes += '';
            checkboxes += '>' +
            '    <label for="pensiones">Pensiones</label>' +
            '   </div>' +
            '   </div>' +
            '   <div class="row">' +
            '    <div class="pull-left">' +
            '       <input type="checkbox" value="6" id="bono" '; 
            asignadas.includes(6) ? checkboxes += 'checked' : checkboxes += '';
            checkboxes += '>' +
            '       <label for="bonos">Bonos</label>' +          
            '    </div>' +
            '   </div>' +
            '   <div class="row">' +
            '     <div class="pull-left">' +
            '       <input type="checkbox" value="7" id="deud" '; 
            asignadas.includes(7) ? checkboxes += 'checked' : checkboxes += '';
            checkboxes += '>' +
            '       <label for="deudores">Deudores Diversos</label>' +          
            '     </div>' +
            '   </div>' +
            '   <div class="row">' +
            '     <div class="pull-left">' +
            '       <input type="checkbox" value="8" id="gast" ';
            asignadas.includes(8) ? checkboxes += 'checked' : checkboxes += '';
            checkboxes += '>' +
            '       <label for="viaticos">Gastos de Viaje</label>' +          
            '     </div>' +
            '   </div>' +
            ' </div>'+
            '<div class="modal-footer">' +
            "</div>";
            swal({
                title: "Seleccion de Estabilizadores",
                html: checkboxes,
                showCloseButton: true,
                showConfirmButton: true,
                showCancelButton: true,
                animation: false,
                customClass: "animated rubberBand",
                width: 700,
                confirmButtonText: "Guardar",
                cancelButtonText: "Cancelar",
                cancelButtonColor: "#d33",
                allowOutsideClick: false,
                cancelButtonColor: "#d33",
                preConfirm: () => {
                  var opciones = [];
                  if(document.getElementById('caja').checked){
                      opciones.push(document.getElementById('caja').value)
                  }
                  if(document.getElementById('inci').checked){
                      opciones.push(document.getElementById('inci').value)
                  }
                  if(document.getElementById('info').checked){
                      opciones.push(document.getElementById('info').value)
                  }
                  if(document.getElementById('fona').checked){
                      opciones.push(document.getElementById('fona').value)
                  }
                  if(document.getElementById('penc').checked){
                      opciones.push(document.getElementById('penc').value)
                  }
                  if(document.getElementById('bono').checked){
                      opciones.push(document.getElementById('bono').value)
                  }
                  if(document.getElementById('deud').checked){
                      opciones.push(document.getElementById('deud').value)
                  }
                  if(document.getElementById('gast').checked){
                      opciones.push(document.getElementById('gast').value)
                  }
                  asignaEstabilizadores(opciones);
                }
              })
            .catch(swal.noop);
        },
        error :function() {
            swal({
              title: "Ocurrio un problema.",
              type: "error",
              allowOutsideClick: false
            }).catch(swal.noop);
            $("#respuesta").val("");
          }
    });
    
  }

  function asignaEstabilizadores(asignacion){
    var modelo = JSON.stringify({
        usuario: $("#noempleado").val(),
        roles : asignacion
    });

    $.ajax({
        url: serverUri + "/v1/encargado/incidencias",
        method: "POST",
        crossDomain: true,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-cache"
        },
        data: modelo,
        success: function() {
          swal({
            title: "Cambios Guardados.",
            type: "success",
            confirmButtonText: "OK",
            showCloseButton: false,
            animation: false,
            customClass: "animated rubberBand",
            allowOutsideClick: false
          })
            .then(function() {
              window.history.go(0);
            })
            .catch(swal.noop);
          $("#respuesta").val("");
        },
        error: function() {
          swal({
            title: "Ocurrio un problema.",
            type: "error",
            allowOutsideClick: false
          }).catch(swal.noop);
          $("#respuesta").val("");
        }
      });
  }
