$(document).ready(function() {

  if (Cookies.get("rolAppGsi") === 'Supervisor') {
    getEncargadoSucursales();
    $("#selectDivSuc").append(
      `<option value="all">TODAS</option>`
    );
  };

  if (Cookies.get("rolAppGsi") === 'SupervisorB') {
    fillNominaB();
    fillHistorico('all');
  };

  if (Cookies.get("rolAppGsi") === 'Administrador') {
    $("#selectDivSuc").append(
      `<option value="all">TODAS</option>`
    );
    getEmpresas();
    fillHistorico('all');
  };

});

let sucCodes = [];
let divCodes = [];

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
          sucCodes.push(empresa.Sociedad);
          $("#selectDivSuc").append(
            `<option value="${empresa.Sociedad}">${empresa.NombreEmpresa}</option>`
          );
        });
        getPeriodos();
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
  
  function getFromDivision() {
    let sociedad = $("#selectDivSuc").val();
  
    fillNomina(sociedad);
    fillHistorico(sociedad);
  };

  //Obtiene todas las divisiones asignadas a un encargado de nomina
  function getEncargadoSucursales(){
    var encargado = Cookies.get("userAppGsi");
    var url = serverUri + '/v1/encargado/sucursal/' + encargado;
    var sucursales = [];

    $.ajax({
      url: url,
      method: "GET",
      success: function(data, statusText, xhr) {
        data.forEach(element => {
  
          if (!sucursales.includes(element.ClaveEmpresa + '&' + element.Empresa)) {
            sucursales.push(element.ClaveEmpresa + '&' + element.Empresa);
            sucCodes.push(element.ClaveEmpresa);
          } 
        });
  
        sucursales.forEach(element => {
          
          let val = element.substr(0, element.indexOf('&'));
          let txt = element.substr(element.indexOf('&') +1, element.length);
  
          $("#selectDivSuc").append(
            `<option value="${val}">${txt}</option>`
          );
  
        });
  
        let sociedad = $("#selectDivSuc").val();
  
        fillNomina(sociedad);
        fillHistorico(sociedad);
  
      },
      error: function(xhr, errMsg, msg) {
        console.log(xhr + " " + errMsg + " " + msg);
      }
    })
  };

  function getPeriodos(){
    var today = new Date();
  
    var dd = today.getDate();
    var mm = today.getMonth() + 1; //January is 0!
    var yyyy = today.getFullYear();
    var hora = today.getHours();
    var min = today.getMinutes();
  
    var mmfix = mm.length === 1 ? '0' + mm : mm;  
  
    let uri = serverUri + "/v1/periodos/" + yyyy + "-" + mmfix + "-" + dd + "/" + hora + ":" + min +  "/all/activas";
    console.log(uri);
    $.ajax({
      url: uri,
      method: "GET",
      success: function(periodo, statusText, xhr) {
        console.log(statusText);
        console.log(xhr.status);
        if(xhr.status===200){
          document.getElementById("prenominaInput").value = periodo[0].PrenominaInicio + " - " + periodo[0].PrenominaFinal;
          document.getElementById("nominaInput").value = periodo[0].NominaInicio + " - " + periodo[0].NominaFinal;
        }else{
          document.getElementById("prenominaInput").value = "No existe periodo de revision de nomina activo";
          document.getElementById("nominaInput").value = "No existe periodo activo";
        }
        fillNomina($("#selectDivSuc").val());
      },
      error: function(xhr, errMsg, msg) {
        swal(
          "Opps..",
          xhr.responseText,
          "error"
        ).catch(swal.noop);
      }
    });
  }
  
  function fillNomina(sociedad) {
    var uriReq = serverUri + "/v1/solnomina";
    var rol = Cookies.get("rolAppGsi");
  
    if ( rol === "null" ||(rol !== "Gerente" && rol !== "Supervisor" && rol !== "Administrador")) {
      return;
    }
          
    if (rol === "Supervisor" || rol === "Administrador") {
      uriReq = serverUri + "/v1/solnomina?empleado=" + Cookies.get("userAppGsi") + "&empresa=" + sociedad; 
    }

    console.log(sociedad);
    console.log(uriReq);

    $.ajax({
      url: uriReq,
      headers: {
        "cache-control": "no-cache"
      },
      type: "GET",
      success: function(nomina, statusText, xhr) {
        var aclara = [];
        var aceptada = [];

        if (nomina != undefined) {
          for (var i = 0; i < nomina.length; i++) {

              if (nomina[i].Estatus === 2) {
                aclara.push([
                  nomina[i].Id,
                  nomina[i].Periodo,
                  nomina[i].NumeroEmpleado,
                  nomina[i].NombreCompleto,
                  nomina[i].NombreEmpresa,
                  nomina[i].Division,
                  nomina[i].TextoDiv,
                  nomina[i].Comentarios,
                  nomina[i].Tipo,
                  nomina[i].FechaEnviado
                ]);
              }

              if (
                nomina[i].Estatus === 1 ||
                nomina[i].Estatus === 3 ||
                nomina[i].Estatus === 4
              ) {
                if (nomina[i].Estatus == 1)
                  var estatus = "Aceptada por Empleado";
                if (nomina[i].Estatus == 3)
                  var estatus = "Aclaracion Aceptada";
                if (nomina[i].Estatus == 4)
                  var estatus = "Aclaracion Negada";
                aceptada.push([
                  nomina[i].Id,
                  nomina[i].Periodo,
                  nomina[i].NumeroEmpleado,
                  nomina[i].NombreCompleto.trim(),
                  nomina[i].NombreEmpresa,
                  nomina[i].Division,
                  nomina[i].TextoDiv,
                  nomina[i].Tipo,
                  estatus,
                  nomina[i].Concepto,
                  nomina[i].Comentarios,
                  nomina[i].Respuesta
                ]);
              }
          }
        }

        if($.fn.dataTable.isDataTable("#aclaraciones")) {
            $("#aclaraciones")
            .DataTable()
            .clear()
            .rows.add(aclara)
            .draw();
            taclaracion;
        } else {
          var taclaracion = $("#aclaraciones").DataTable({
            language: {
              url:
                "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
            },
            data: aclara,
            pageLength: 20,
            deferRender: true,
            columnDefs: [
              {
                targets: -1,
                defaultContent:
                  '<a href="javascript:;" class="btn default blue"><i class="fa fa-pencil"></i></a>'
              },
              {
                targets: [0],
                visible: false
              },
              {
                targets: [5],
                visible: false
              },
              {
                targets: [9],
                visible: false
              }
            ]
          });
        }

        $("#aclaraciones").DataTable().order(0,'desc').draw();

        $("#aclaraciones tbody").on("click", "a", function() {
          var data = taclaracion.row($(this).parents("tr")).data();
          attendModal(data[0], data[2], data[6], data[3], data[7], data[9]);
        });

        if($.fn.dataTable.isDataTable("#aceptadas")) {
            $("#aceptadas")
            .DataTable()
            .clear()
            .rows.add(aceptada)
            .draw();
            taceptadas;
        } else {
          var taceptadas = $("#aceptadas").DataTable({
            language: {
              url:
                "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
            },
            columnDefs: [
              {
                targets: -1,
                defaultContent:
                  '<a href="javascript:;" class="btn default blue"><i class="fa fa-eye"></i></a>'
              },   
              {
                targets: [5],
                visible: false
              },            
              {
                targets: [0],
                visible: false
              },
              {
                targets: [7],
                visible: false
              },
              {
                targets: [9],
                visible: false
              }
            ],
            data: aceptada,
            deferRender: true,
            pageLength: 20,
            rowCallback: formatEstatusCerradas
          }); 
        }

        $("#aceptadas").DataTable().order([0,'desc']).draw();

        $("#aceptadas tbody").on("click", "a", function() {
          var data = taceptadas.row($(this).parents("tr")).data();
          reviewModal(data[0], data[2], data[6], data[3], data[10], data[11]);
        });

        $("#loading").hide();
        $("#nomina").show();
      },
      error: function(xhr, errMsg, msg) {
        console.log(errMsg);
        $("#contactsWarning").show();
        $("#loading").hide();
      }
    });
  }
  
  function attendModal(id, noemp, division, nombre, comentarios, fecha) {
    swal
      .queue([
        {
          title: "Solicitud de Aclaracion",
          html:
            '<div class="row">' +
            '	<div class="form-group col-md-4">' +
            "		<label>No. Empleado</label>" +
            '		<div class="input-group input-icon right">' +
            '			<span class="input-group-addon">' +
            '				<i class="fa fa-barcode font-blue"></i>' +
            "			</span>" +
            '			<input id="anoempleado" class="input-error form-control" disabled>' +
            "		</div>" +
            "	</div>" +
            '<div class="form-group col-md-4">' +
            "		<label>Fecha</label>" +
            '		<div class="input-group input-icon right">' +
            '			<span class="input-group-addon">' +
            '				<i class="fa fa-barcode font-blue"></i>' +
            "			</span>" +
            '			<input id="fechasolicitud" class="input-error form-control" disabled>' +
            "		</div>" +
            "	</div>" +
            '<div class="form-group col-md-4">' +
            "		<label>Division</label>" +
            '		<div class="input-group input-icon right">' +
            '			<span class="input-group-addon">' +
            '				<i class="fa fa-barcode font-blue"></i>' +
            "			</span>" +
            '			<input id="division" class="input-error form-control" disabled>' +
            "		</div>" +
            "	</div>" +
            '	<div class="form-group col-md-4" hidden>' +
            "		<label>Id</label>" +
            '		<div class="input-group input-icon right">' +
            '			<span class="input-group-addon">' +
            '				<i class="fa fa-barcode font-blue"></i>' +
            "			</span>" +
            '			<input id="aid" class="input-error form-control" disabled>' +
            "		</div>" +
            "	</div>" +
            "</div>" +
            '<div class="row">' +
            '	<div class="form-group col-md-8">' +
            "		<label>Nombre</label>" +
            '		<div class="input-group input-icon right">' +
            '			<span class="input-group-addon">' +
            '				<i class="fa fa-user font-blue"></i>' +
            "			</span>" +
            '			<input id="anombre" class="input-error form-control" disabled>' +
            "		</div>" +
            "	</div>" +
            "</div>" +
            '<div class="row">' +
            '	<div class="col-md-12">' +
            '		<textarea class="form-control" rows="8" cols="20" id="acomentarios" disabled></textarea>' +
            "	</div>" +
            "</div>" +
            '<div class="row">' +
            '	<div class="form-group col-md-12">' +
            '		<label class="control-label">Respuesta</label>' +
            '		<textarea id="respuesta" class="form-control" rows="4" cols="20" onkeyup="keyupFunction()"></textarea>' +
            "	</div>" +
            "</div>" +
          '<div class="row">' +
            '<div class="modal-footer">' +
            '	<a href="javascript:;" id="baccept" class="btn btn-lg green" onclick="updateAttend(3); pushNotification();"><i class="fa fa-check"></i> Aceptar Aclaración</a>' +
            '	<a href="javascript:;" id="breject" class="btn btn-lg red-thunderbird" onclick="updateAttend(4); pushNotification();"><i class="fa fa-close"></i> Rechazar Aclaración</a>' +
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
    $("#aid").val(id);
    $("#anoempleado").val(noemp);
    $("#division").val(division);
    $("#anombre").val(nombre);
    $("#acomentarios").val(comentarios);
    $("#fechasolicitud").val(fecha);
  }

  function keyupFunction() {

    let cLength = $("#respuesta").val().length;

    if (140 - cLength < 30) {
      $("#leftChar").removeClass();
      $("#leftChar").addClass('font-red-thunderbird');
    } else if (140 - cLength < 80) {
      $("#leftChar").removeClass();
      $("#leftChar").addClass('font-yellow-crusta');
    } else {
      $("#leftChar").removeClass();
      $("#leftChar").addClass('font-green-jungle');
    }
    

    $("#leftChar").text(140 - cLength + ' caracteres restantes');
  }
  
  function fillNomina2(sociedad) {
  
    let soc = sociedad;
  
    var today = new Date();
  
    var dd = today.getDate();
    var mm = today.getMonth() + 1; //January is 0!
    var yyyy = today.getFullYear();
    var hora = today.getHours();
    var min = today.getMinutes();
  
    var mmfix = mm.length === 1 ? '0' + mm : mm;  
  
    let uri = serverUri + "/v1/periodos/" + yyyy + "-" + mmfix + "-" + dd + "/" + hora + ":" + min +  "/all/activas";
    //let uri = serverUri + "/v1/periodos/2019-7-9/14:34/all/activas";
    console.log(uri);
    $.ajax({
      url: uri,
      method: "GET",
      headers: {
        "content-type": "application/json",
        "cache-control": "no-cache",
        "postman-token": "ed686e2a-d051-d750-9cfe-6002a6d13548"
      },
      success: function(periodo, statusText, xhr) {
  
        if (xhr.status !== 404) {
          var uriReq = serverUri + "/v1/solnomina";
          var rol = Cookies.get("rolAppGsi");
  
          if ( rol === "null" ||(rol !== "Gerente" && rol !== "Supervisor" && rol !== "Administrador")) {
            return;
          }
          
          if (rol === "Supervisor" || rol === "Administrador") {
            var uriReq = serverUri + "/v1/solnomina?empleado=" + Cookies.get("userAppGsi") + "&empresa=" + soc; 
          }

          console.log(uriReq);
          $("#loading").show();
          $("#nomina").hide();
  
          $.ajax({
            url: uriReq,
            headers: {
              "cache-control": "no-cache"
            },
            type: "GET",
            success: function(nomina, statusText, xhr) {
  
              document.getElementById("prenominaInput").value = periodo[0].PrenominaInicio + " - " + periodo[0].PrenominaFinal;
              document.getElementById("nominaInput").value = periodo[0].NominaInicio + " - " + periodo[0].NominaFinal;
  
              var aclara = [];
              var aceptada = [];
  
              if (nomina != undefined) {
                for (var i = 0; i < nomina.length; i++) {

                    if (nomina[i].Estatus === 2) {
                      aclara.push([
                        nomina[i].Id,
                        nomina[i].Periodo,
                        nomina[i].NumeroEmpleado,
                        nomina[i].NombreCompleto,
                        nomina[i].NombreEmpresa,
                        nomina[i].Division,
                        nomina[i].TextoDiv,
                        nomina[i].Comentarios,
                        nomina[i].Tipo,
                        nomina[i].FechaEnviado
                      ]);
                    }

                    if (
                      nomina[i].Estatus === 1 ||
                      nomina[i].Estatus === 3 ||
                      nomina[i].Estatus === 4
                    ) {
                      if (nomina[i].Estatus == 1)
                        var estatus = "Aceptada por Empleado";
                      if (nomina[i].Estatus == 3)
                        var estatus = "Aclaracion Aceptada";
                      if (nomina[i].Estatus == 4)
                        var estatus = "Aclaracion Negada";
                      aceptada.push([
                        nomina[i].Id,
                        nomina[i].Periodo,
                        nomina[i].NumeroEmpleado,
                        nomina[i].NombreCompleto.trim(),
                        nomina[i].NombreEmpresa,
                        nomina[i].Division,
                        nomina[i].TextoDiv,
                        nomina[i].Tipo,
                        estatus,
                        nomina[i].Concepto,
                        nomina[i].Comentarios,
                        nomina[i].Respuesta
                      ]);
                    }
                }
              }
  
              if($.fn.dataTable.isDataTable("#aclaraciones")) {
                  $("#aclaraciones")
                  .DataTable()
                  .clear()
                  .rows.add(aclara)
                  .draw();
                  taclaracion;
              } else {
                var taclaracion = $("#aclaraciones").DataTable({
                  language: {
                    url:
                      "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
                  },
                  data: aclara,
                  pageLength: 20,
                  deferRender: true,
                  columnDefs: [
                    {
                      targets: -1,
                      defaultContent:
                        '<a href="javascript:;" class="btn default blue"><i class="fa fa-pencil"></i></a>'
                    },
                    {
                      targets: [0],
                      visible: false
                    },
                    {
                      targets: [5],
                      visible: false
                    },
                    {
                      targets: [9],
                      visible: false
                    }
                  ]
                });
              }

              $("#aclaraciones").DataTable().order(0,'desc').draw();
  
              $("#aclaraciones tbody").on("click", "a", function() {
                var data = taclaracion.row($(this).parents("tr")).data();
                //console.log(data);
                attendModal(data[0], data[2], data[6], data[3], data[7], data[9]);
              });
  
              if($.fn.dataTable.isDataTable("#aceptadas")) {
                  $("#aceptadas")
                  .DataTable()
                  .clear()
                  .rows.add(aceptada)
                  .draw();
                  taceptadas;
              } else {
                var taceptadas = $("#aceptadas").DataTable({
                  language: {
                    url:
                      "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
                  },
                  columnDefs: [
                    {
                      targets: -1,
                      defaultContent:
                        '<a href="javascript:;" class="btn default blue"><i class="fa fa-eye"></i></a>'
                    },   
                    {
                      targets: [5],
                      visible: false
                    },            
                    {
                      targets: [0],
                      visible: false
                    },
                    {
                      targets: [7],
                      visible: false
                    },
                    {
                      targets: [9],
                      visible: false
                    }
                  ],
                  data: aceptada,
                  deferRender: true,
                  pageLength: 20,
                  rowCallback: formatEstatusCerradas
                }); 
              }

              $("#aceptadas").DataTable().order([0,'desc']).draw();

              $("#aceptadas tbody").on("click", "a", function() {
                var data = taceptadas.row($(this).parents("tr")).data();
                reviewModal(data[0], data[2], data[6], data[3], data[10], data[11]);
              });
  
              $("#loading").hide();
              $("#nomina").show();
            },
            error: function(xhr, errMsg, msg) {
              $("#contactsWarning").show();
              $("#loading").hide();
            }
          });
        }
        if (xhr.status === 204) {
          swal(
            "Opps..",
            xhr.status +
              " - No Existen Periodos de Revision de nomina Activa. ",
            "error"
          )
            .then(function() {
              $("#loading").hide();
              $("#nomina").show();
              //window.location.href = "home.html";
            })
            .catch(swal.noop);
        }
      },
      error: function(xhr, errMsg, msg) {
        swal(
          "Opps..",
          xhr.responseText,
          "error"
        )
          .then(function() {
            $("#loading").hide();
            $("#nomina").show();
          })
          .catch(swal.noop);
      }
    });
  }

  function fillNominaB() {
    console.log("asdasd");
    var today = new Date();
  
    var dd = today.getDate();
    var mm = today.getMonth() + 1; //January is 0!
    var yyyy = today.getFullYear();
    var hora = today.getHours();
    var min = today.getMinutes();
  
    var mmfix = mm.length === 1 ? '0' + mm : mm;  
  
    let uri = serverUri + "/v1/periodos/" + yyyy + "-" + mmfix + "-" + dd + "/" + hora + ":" + min +  "/all/activas";
    //let uri = serverUri + "/v1/periodos/2019-7-9/14:34/all/activas";
    console.log(uri);
    $.ajax({
      url: uri,
      method: "GET",
      headers: {
        "content-type": "application/json",
        "cache-control": "no-cache",
        "postman-token": "ed686e2a-d051-d750-9cfe-6002a6d13548"
      },
      success: function(periodo, statusText, xhr) {
  
        if (xhr.status !== 404) {
          var uriReq = serverUri + "/v1/solnominab";
          var rol = Cookies.get("rolAppGsi");
          console.log(uriReq);
  
          if ( rol === "null" ||(rol !== "Gerente" && rol !== "Supervisor" && rol !== "SupervisorB" && rol !== "Administrador")) {
            return;
          }

          $("#loading").show();
          $("#nomina").hide();
  
          $.ajax({
            url: uriReq,
            headers: {
              "cache-control": "no-cache"
            },
            type: "GET",
            success: function(nomina, statusText, xhr) {
  
              document.getElementById("prenominaInput").value = periodo[0].PrenominaInicio + " - " + periodo[0].PrenominaFinal;
              document.getElementById("nominaInput").value = periodo[0].NominaInicio + " - " + periodo[0].NominaFinal;
  
              var aclara = [];
              var aceptada = [];
  
              if (nomina != undefined) {
                for (var i = 0; i < nomina.length; i++) {

                    if (nomina[i].Estatus === 2) {
                      aclara.push([
                        nomina[i].Id,
                        nomina[i].Periodo,
                        nomina[i].NumeroEmpleado,
                        nomina[i].NombreCompleto,
                        nomina[i].NombreEmpresa,
                        nomina[i].Division,
                        nomina[i].TextoDiv,
                        nomina[i].Comentarios,
                        nomina[i].Tipo,
                        nomina[i].FechaEnviado
                      ]);
                    }

                    if (
                      nomina[i].Estatus === 1 ||
                      nomina[i].Estatus === 3 ||
                      nomina[i].Estatus === 4
                    ) {
                      if (nomina[i].Estatus == 1)
                        var estatus = "Aceptada por Empleado";
                      if (nomina[i].Estatus == 3)
                        var estatus = "Aclaracion Aceptada";
                      if (nomina[i].Estatus == 4)
                        var estatus = "Aclaracion Negada";
                      aceptada.push([
                        nomina[i].Id,
                        nomina[i].Periodo,
                        nomina[i].NumeroEmpleado,
                        nomina[i].NombreCompleto.trim(),
                        nomina[i].NombreEmpresa,
                        nomina[i].Division,
                        nomina[i].TextoDiv,
                        nomina[i].Tipo,
                        estatus,
                        nomina[i].Concepto,
                        nomina[i].Comentarios,
                        nomina[i].Respuesta
                      ]);
                    }
                }
              }
  
              if($.fn.dataTable.isDataTable("#aclaraciones")) {
                  $("#aclaraciones")
                  .DataTable()
                  .clear()
                  .rows.add(aclara)
                  .draw();
                  taclaracion;
              } else {
                var taclaracion = $("#aclaraciones").DataTable({
                  language: {
                    url:
                      "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
                  },
                  data: aclara,
                  pageLength: 20,
                  deferRender: true,
                  columnDefs: [
                    {
                      targets: -1,
                      defaultContent:
                        '<a href="javascript:;" class="btn default blue"><i class="fa fa-pencil"></i></a>'
                    },
                    {
                      targets: [0],
                      visible: false
                    },
                    {
                      targets: [5],
                      visible: false
                    },
                    {
                      targets: [9],
                      visible: false
                    }
                  ]
                });
              }

              $("#aclaraciones").DataTable().order(0,'desc').draw();
  
              $("#aclaraciones tbody").on("click", "a", function() {
                var data = taclaracion.row($(this).parents("tr")).data();
                //console.log(data);
                attendModal(data[0], data[2], data[6], data[3], data[7], data[9]);
              });
  
              if($.fn.dataTable.isDataTable("#aceptadas")) {
                  $("#aceptadas")
                  .DataTable()
                  .clear()
                  .rows.add(aceptada)
                  .draw();
                  taceptadas;
              } else {
                var taceptadas = $("#aceptadas").DataTable({
                  language: {
                    url:
                      "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
                  },
                  columnDefs: [
                    {
                      targets: -1,
                      defaultContent:
                        '<a href="javascript:;" class="btn default blue"><i class="fa fa-eye"></i></a>'
                    },   
                    {
                      targets: [5],
                      visible: false
                    },            
                    {
                      targets: [0],
                      visible: false
                    },
                    {
                      targets: [7],
                      visible: false
                    },
                    {
                      targets: [9],
                      visible: false
                    }
                  ],
                  data: aceptada,
                  deferRender: true,
                  pageLength: 20,
                  rowCallback: formatEstatusCerradas
                }); 
              }

              $("#aceptadas").DataTable().order([0,'desc']).draw();

              $("#aceptadas tbody").on("click", "a", function() {
                var data = taceptadas.row($(this).parents("tr")).data();
                reviewModal(data[0], data[2], data[6], data[3], data[10], data[11]);
              });
  
              $("#loading").hide();
              $("#nomina").show();
            },
            error: function(xhr, errMsg, msg) {
              $("#contactsWarning").show();
              $("#loading").hide();
            }
          });
        }
        if (xhr.status === 204) {
          swal(
            "Opps..",
            xhr.status +
              " - No Existen Periodos de Revision de nomina Activa. ",
            "error"
          )
            .then(function() {
              $("#loading").hide();
              $("#nomina").show();
              //window.location.href = "home.html";
            })
            .catch(swal.noop);
        }
      },
      error: function(xhr, errMsg, msg) {
        swal(
          "Opps..",
          xhr.responseText,
          "error"
        )
          .then(function() {
            $("#loading").hide();
            $("#nomina").show();
          })
          .catch(swal.noop);
      }
    });
  }
  
  function attendModal(id, noemp, division, nombre, comentarios, fecha) {
    swal
      .queue([
        {
          title: "Solicitud de Aclaracion",
          html:
            '<div class="row">' +
            '	<div class="form-group col-md-4">' +
            "		<label>No. Empleado</label>" +
            '		<div class="input-group input-icon right">' +
            '			<span class="input-group-addon">' +
            '				<i class="fa fa-barcode font-blue"></i>' +
            "			</span>" +
            '			<input id="anoempleado" class="input-error form-control" disabled>' +
            "		</div>" +
            "	</div>" +
            '<div class="form-group col-md-4">' +
            "		<label>Fecha</label>" +
            '		<div class="input-group input-icon right">' +
            '			<span class="input-group-addon">' +
            '				<i class="fa fa-barcode font-blue"></i>' +
            "			</span>" +
            '			<input id="fechasolicitud" class="input-error form-control" disabled>' +
            "		</div>" +
            "	</div>" +
            '<div class="form-group col-md-4">' +
            "		<label>Division</label>" +
            '		<div class="input-group input-icon right">' +
            '			<span class="input-group-addon">' +
            '				<i class="fa fa-barcode font-blue"></i>' +
            "			</span>" +
            '			<input id="division" class="input-error form-control" disabled>' +
            "		</div>" +
            "	</div>" +
            '	<div class="form-group col-md-4" hidden>' +
            "		<label>Id</label>" +
            '		<div class="input-group input-icon right">' +
            '			<span class="input-group-addon">' +
            '				<i class="fa fa-barcode font-blue"></i>' +
            "			</span>" +
            '			<input id="aid" class="input-error form-control" disabled>' +
            "		</div>" +
            "	</div>" +
            "</div>" +
            '<div class="row">' +
            '	<div class="form-group col-md-8">' +
            "		<label>Nombre</label>" +
            '		<div class="input-group input-icon right">' +
            '			<span class="input-group-addon">' +
            '				<i class="fa fa-user font-blue"></i>' +
            "			</span>" +
            '			<input id="anombre" class="input-error form-control" disabled>' +
            "		</div>" +
            "	</div>" +
            "</div>" +
            '<div class="row">' +
            '	<div class="col-md-12">' +
            '		<textarea class="form-control" rows="8" cols="20" id="acomentarios" disabled></textarea>' +
            "	</div>" +
            "</div>" +
            '<div class="row">' +
            '	<div class="form-group col-md-12">' +
            '		<label class="control-label">Respuesta</label>' +
            '		<textarea id="respuesta" class="form-control" rows="4" cols="20" onkeyup="keyupFunction()"></textarea>' +
            "	</div>" +
            "</div>" +
          '<div class="row">' +
            '<div class="modal-footer">' +
            '	<a href="javascript:;" id="baccept" class="btn btn-lg green" onclick="updateAttend(3); pushNotification();"><i class="fa fa-check"></i> Aceptar Aclaración</a>' +
            '	<a href="javascript:;" id="breject" class="btn btn-lg red-thunderbird" onclick="updateAttend(4); pushNotification();"><i class="fa fa-close"></i> Rechazar Aclaración</a>' +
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
    $("#aid").val(id);
    $("#anoempleado").val(noemp);
    $("#division").val(division);
    $("#anombre").val(nombre);
    $("#acomentarios").val(comentarios);
    $("#fechasolicitud").val(fecha);
  }

  function keyupFunction() {

    let cLength = $("#respuesta").val().length;

    if (140 - cLength < 30) {
      $("#leftChar").removeClass();
      $("#leftChar").addClass('font-red-thunderbird');
    } else if (140 - cLength < 80) {
      $("#leftChar").removeClass();
      $("#leftChar").addClass('font-yellow-crusta');
    } else {
      $("#leftChar").removeClass();
      $("#leftChar").addClass('font-green-jungle');
    }
    

    $("#leftChar").text(140 - cLength + ' caracteres restantes');
  }
  function enableButtons() {

    var values = $('input:checkbox[name="concepto"]:checked')
                .map(function() {
                  return $(this).val();
                }).get();

    console.log('Values: ' + values + ' ' + values.length);

    if(values.length > 0) {
      $("#baccept").removeClass('disabled');
      $("#breject").removeClass('disabled');
    } else {
      $("#baccept").addClass('disabled');
      $("#breject").addClass('disabled');
    }
  }

  /**
   * PushNotification 
   * código 104 - Nóminas
   */
  function pushNotification() {
    console.log('TAG: ' + $("#anoempleado").val());
    let tag = $("#anoempleado").val();
    let pushURL = serverUri + '/v1/pushnotification';
    
    var dPayload = JSON.stringify({
      tag   : tag,
      code  : 104,
      message: "Hemos respondido a un solicitud"
    });

    console.log(dPayload);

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
  
  /**
   * 
   * @param { 3: aclaración aceptada, 4: aclaración rechadaza } val 
   */
  function updateAttend(val) {

    var modelo = JSON.stringify({
      estatus   : val,
      usuario   : Cookies.get("userAppGsi"),
      respuesta : $("#respuesta").val()
    });
  
    $.ajax({
      url: serverUri + "/v1/solnomina/" + $("#aid").val(),
      method: "PUT",
      async: true,
      crossDomain: true,
      headers: {
        "content-type": "application/json",
        "cache-control": "no-cache"
      },
      processData: false,
      data: modelo,
      success: function() {
        swal({
          title: "Solicitud Cerrada con Exito.",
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
          title: "Ocurrio un problema verifique su informacion.",
          type: "error",
          allowOutsideClick: false
        }).catch(swal.noop);
        $("#respuesta").val("");
      }
    });
  }
  
  function fillHistorico(sociedad) {
    
    let soc = sociedad;

    var rol = Cookies.get("rolAppGsi");
  
    if ( rol === "null" ||(rol !== "Gerente" && rol !== "Supervisor" && rol !== "SupervisorB" && rol !== "Administrador")) {
      return;
    }
  
    if (rol === "Supervisor" || rol === "Administrador" || rol === "SupervisorB") {

      if (soc === 'all') {
        var uriReq = serverUri + "/v1/solnomina/historico";
      } else {
        var uriReq = serverUri + "/v1/solnomina/historico?empresa=" + soc;
      }
    }

    $.ajax({
      url: uriReq,
      method: "GET",
      headers: {
        "content-type": "application/json"
      },
      success: function(nomina) {

        var historico = [];
        var estatus = "";
        if (nomina != undefined) {
          console.log(nomina[0]);
          for (var i = 0; i < nomina.length; i++) {
              switch (nomina[i].Estatus) {
                case 1:
                  estatus = "Aceptada por Empleado";
                  break;
                case 2:
                  estatus = "Pendiente de atender";
                  break;
                case 3:
                  estatus = "Aclaracion Aceptada";
                  break;
                case 4:
                  estatus = "Aclaracion Negada";
                  break;
                default:
                  estatus = "";
                  break;
              }
              
              historico.push([
                nomina[i].Id,
                nomina[i].Periodo,
                nomina[i].NumeroEmpleado,
                nomina[i].NombreCompleto.trim(),
                nomina[i].NombreEmpresa,
                nomina[i].Division,
                nomina[i].TextoDiv,
                nomina[i].Tipo[0],
                estatus,
                nomina[i].Concepto,
                nomina[i].Comentarios,
                nomina[i].Respuesta
              ]);
          }
        } 
        
        if($.fn.dataTable.isDataTable("#tableHistorico")) {
          $("#tableHistorico")
          .DataTable()
          .clear()
          .rows.add(historico)
          .draw();
          tHistorico;
        } else {
          var tHistorico = $("#tableHistorico").DataTable({
            language: {
              url:
                "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
            },
            columnDefs: [
              {
                targets: -1,
                defaultContent:
                  '<a href="javascript:;" class="btn default blue"><i class="fa fa-eye"></i></a>'
              },            
              {
                targets: [0],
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
                targets: [11],
                visible: false
              }   
            ],
            data: historico,
            deferRender: true,
            pageLength: 20,
            rowCallback: formatEstatusHistorico
          });
        }

        $("#tableHistorico").DataTable().order([0, 'desc']).draw();

        $("#tableHistorico tbody").on("click", "a", function() {
          var data = tHistorico.row($(this).parents("tr")).data();
          console.log(data);
          // id, noemp, nombre, comentarios, respuesta
          reviewModal(data[0], data[2], data[6],data[3], data[10], data[11]);
        });

      },
      error: function(xhr, errMsg, msg) {
        console.log(xhr + " " + errMsg + " " + msg);
      }
    });
  }
  
  function formatEstatusCerradas(row, data, index) {
  console.log(data);
    switch(data[8]) {
      case "Aclaracion Negada":
      $("td:eq(5)", row)
          .addClass("bold font-red-thunderbird");
      break;
      case "Aclaracion Aceptada":
      $("td:eq(5)", row)
          .addClass("bold font-green-jungle");
      break;
      case "Aceptada por Empleado":
      $("td:eq(5)", row)
          .addClass("bold font-green-jungle");
      break;
    }
  }
  
  function formatEstatusHistorico(row, data, index) {
  
    switch(data[8]) {
      case "Aclaracion Negada":
      $("td:eq(5)", row)
          .addClass("bold font-red-thunderbird");
      break;
      case "Aclaracion Aceptada":
      $("td:eq(5)", row)
          .addClass("bold font-green-jungle");
      break;
      case "Pendiente de atender":
      $("td:eq(5)", row)
          .addClass("bold font-yellow-crusta");
      break;
      case "Aceptada por Empleado":
      $("td:eq(5)", row)
          .addClass("bold font-green-jungle");
      break;
    }
  }

  function reviewModal(id, noemp, divison, nombre, comentarios, respuesta) {
    console.log(divison);
    swal
      .queue([
        {
          title: "Solicitud de Aclaracion",
          html:
            '<div class="row">' +
            '	<div class="form-group col-md-4">' +
            "		<label>No. Empleado</label>" +
            '		<div class="input-group input-icon right">' +
            '			<span class="input-group-addon">' +
            '				<i class="fa fa-barcode font-blue"></i>' +
            "			</span>" +
            '			<input id="anoempleado" class="input-error form-control" disabled>' +
            "		</div>" +
            "	</div>" +
            '	<div class="form-group col-md-4" hidden>' +
            "		<label>Id</label>" +
            '		<div class="input-group input-icon right">' +
            '			<span class="input-group-addon">' +
            '				<i class="fa fa-barcode font-blue"></i>' +
            "			</span>" +
            '			<input id="aid" class="input-error form-control" disabled>' +
            "		</div>" +
            "	</div>" +
            '	<div class="form-group col-md-4" hidden>' +
            "		<label>Division</label>" +
            '		<div class="input-group input-icon right">' +
            '			<span class="input-group-addon">' +
            '				<i class="fa fa-barcode font-blue"></i>' +
            "			</span>" +
            '			<input id="division" class="input-error form-control" disabled>' +
            "		</div>" +
            "	</div>" +
            "</div>" +
            '<div class="row">' +
            '	<div class="form-group col-md-8">' +
            "		<label>Nombre</label>" +
            '		<div class="input-group input-icon right">' +
            '			<span class="input-group-addon">' +
            '				<i class="fa fa-user font-blue"></i>' +
            "			</span>" +
            '			<input id="anombre" class="input-error form-control" disabled>' +
            "		</div>" +
            "	</div>" +
            "</div>" +
            '<div class="row">' +
            '	<div class="col-md-12">' +
            '		<textarea class="form-control" rows="8" cols="20" id="acomentarios" disabled></textarea>' +
            "	</div>" +
            "</div>" +
            '<div class="row">' +
            '	<div class="form-group col-md-12">' +
            '		<label class="control-label">Respuesta</label>' +
            '		<textarea id="respuesta" class="form-control" maxlength="140" rows="4" cols="20" onkeyup="keyupFunction()" disabled></textarea>' +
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
    $("#aid").val(id);
    $("#division").val(divison);
    $("#anoempleado").val(noemp);
    $("#anombre").val(nombre);
    $("#acomentarios").val(comentarios);
    $("#respuesta").val(respuesta);
  }