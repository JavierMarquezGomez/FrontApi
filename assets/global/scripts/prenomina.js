// $(document).ready(function() {
//   //console.log(Cookies.get("rolAppGsi"));

//   $("#selectDivSuc").append(
//     `<option value="all">TODAS</option>`
//   );

//   $("#selectDivDiv").append(
//     `<option value="all">TODAS</option>`
//   );

//   if (Cookies.get("rolAppGsi") === 'Supervisor') {
//     getEncargadoSucursales();
//   };

//   if (Cookies.get("rolAppGsi") === 'Administrador') {
//     getEmpresas();
//   };

// });

// if (Cookies.get("rolAppGsi") === 'Administrador') {
//   $("#selectDivSuc").change(function() { getDivisiones() });
// };

// let sucCodes = [];
// let divCodes = [];

// function getEmpresas() {
//   $.ajax({
//     url: serverUri + "/v1/empresas",
//     method: "GET",
//     async: true,
//     crossDomain: true,
//     headers: {
//       "content-type": "application/json",
//       "cache-control": "no-cache"
//     },
//     processData: false,
//     success: function(data, statusText, xhr) {
//       data.forEach(empresa => {
//         sucCodes.push(empresa.Sociedad);
//         $("#selectDivSuc").append(
//           `<option value="${empresa.Sociedad}">${empresa.NombreEmpresa}</option>`
//         );
//       });
//       getDivisiones();
//     },
//     error: function() {
//       swal({
//         title: "Ocurrio un problema al buscar las empresas",
//         type: "error",
//         allowOutsideClick: false
//       }).catch(swal.noop);
//     }
//   });
  
// }

// function getDivisiones() {
//   let sociedad = $("#selectDivSuc option:selected").val();
//   switch (sociedad){
//     case "all":
//       $("#selectDivDiv").empty();
//       $("#selectDivDiv").append(
//         `<option value="all">TODAS</option>`
//       );
//       getFromDivision();
//       break;
//     case null:
//       $("#selectDivDiv").empty();
//       $("#selectDivDiv").append(
//         `<option value="all">TODAS</option>`
//       );
//       getFromDivision();
//       break;
//     default:
//       $("#selectDivDiv").empty();
//       $("#selectDivDiv").append(
//         `<option value="all">TODAS</option>`
//       );
//       divCodes = [];

//       let sociedad = $("#selectDivSuc option:selected").val() !== null ? $("#selectDivSuc option:selected").val() : sucCodes[0];
//       let nombreSoc = $("#selectDivSuc option:selected").text();

//       $.ajax({
//         url: serverUri + "/v1/sucursales/" + sociedad,
//         method: "GET",
//         async: true,
//         crossDomain: true,
//         headers: {
//           "content-type": "application/json",
//           "cache-control": "no-cache"
//         },
//         processData: false,
//         success: function(data, statusText, xhr) {
//           data.forEach(element => {
//               divCodes.push(element.Clave);
//               $("#selectDivDiv").append(
//                   `<option value="${element.Clave}">${nombreSoc} ${element.Sucursal}</option>`
//               );
//           });
//           getFromDivision()
//         },
//         error: function() {
//           swal({
//             title: "Ocurrio un problema al buscar las sucursales",
//             type: "error",
//             type: "error",
//             allowOutsideClick: false
//           }).catch(swal.noop);
//         }
//       });
//       break;
//     }
//   }

// function getFromDivision() {
  
//   let sociedad = $("#selectDivSuc").val();
//   let division = $("#selectDivDiv").val();

//   console.log('Sociedad: ' + sociedad + ' Division: ' + division);

//   fillPrenomina(sociedad, division);
//   fillHistorico(sociedad, division);
// }

// //Obtiene todas las divisiones asignadas a un encargado de nomina
// function getEncargadoSucursales() {
//   var encargado = Cookies.get("userAppGsi");
//   var url = serverUri + '/v1/encargado/sucursal/' + encargado;

//   $.ajax({
//     url: url,
//     method: "GET",
//     success: function(data) {

//       $("#selectDivSuc").append(
//         `<option value="all">Todo</option>`
//       );

//       $("#selectDivDiv").append(
//         `<option value="all">Todo</option>`
//       );

//       let sucursales = [];

//       data.forEach(element => {
//         if (!sucursales.includes(element.ClaveEmpresa + '&' + element.Empresa)) {
//           sucursales.push(element.ClaveEmpresa + '&' + element.Empresa);
//           sucCodes.push(element.ClaveEmpresa);
//         } 

//         divCodes.push(element.ClaveSucursal);
//         $("#selectDivDiv").append(
//           `<option value="${element.ClaveSucursal}">${element.Empresa} - ${element.Sucursal}</option>`
//         );
        
//       });

//       sucursales.forEach(element => {
        
//         let val = element.substr(0, element.indexOf('&'));
//         let txt = element.substr(element.indexOf('&') +1, element.length);

//         $("#selectDivSuc").append(
//           `<option value="${val}">${txt}</option>`
//         );

//       });

//       let sociedad = $("#selectDivSuc").val();
//       let division = $("#selectDivDiv").val();

//       fillPrenomina(sociedad, division);
      
//       fillHistorico(sociedad, division);

//     },
//     error: function(xhr, errMsg, msg) {
//       //console.log(xhr + " " + errMsg + " " + msg);
//     }
//   });

// }

// function fillPrenomina(sociedad, division) {

//   let soc = sociedad;
//   let div = division;

//   var today = new Date();

//   var dd = today.getDate();
//   var mm = today.getMonth() + 1; //January is 0!
//   var yyyy = today.getFullYear();

//   var mmfix = mm.length === 1 ? '0' + mm : mm;  

//   let uri = serverUri + "/v1/periodos/" + yyyy + "-" + mmfix + "-" + dd + "/all/activas";
//   //let uri = serverUri + "/v1/periodos/" + 2018 + "-" + 11 + "-" + 07 + "/all/activas";
//   $.ajax({
//     url: uri,
//     method: "GET",
//     headers: {
//       "content-type": "application/json",
//       "cache-control": "no-cache",
//       "postman-token": "ed686e2a-d051-d750-9cfe-6002a6d13548"
//     },
//     success: function(periodo, xhr) {

//       if (xhr.status !== 404) {
//         var uriReq = serverUri + "/v1/solprenomina";
//         var rol = Cookies.get("rolAppGsi");

//         if ( rol === "null" || (rol !== "Gerente" && rol !== "Supervisor" && rol !== "Administrador")) {
//           return;
//         }

//         if (rol === "Supervisor" || rol === "Administrador") {
//           var empresa = Cookies.get("empresaAppGsi");
//           var sucursal = Cookies.get("sucursalAppGsi");

//           if (soc === null && div === null) {
//             var uriReq = serverUri + "/v1/solprenomina";
//           } else if(soc === null) {
//             var uriReq = serverUri + "/v1/solprenomina?sucursal=" + div;
//           } else if(div === null) {
//             var uriReq = serverUri + "/v1/solprenomina?empresa=" + soc;
//           } else {
//             var uriReq = serverUri + "/v1/solprenomina?empresa=" + soc + "&sucursal=" + div;
//           }
//         }

//         $("#loading").show();
//         $("#prenomina").hide();

//         $.ajax({
//           url: uriReq,
//           headers: {
//             "cache-control": "no-cache"
//           },
//           type: "Get",
//           success: function(prenomina) {
            
//             document.getElementById("prenominaInput").value = periodo[0].PrenominaInicio + " - " + periodo[0].PrenominaFinal;
//             document.getElementById("nominaInput").value = periodo[0].NominaInicio + " - " + periodo[0].NominaFinal;

//             var aclara = [];
//             var aceptada = [];

//             if (prenomina != undefined) {
//               for (var i = 0; i < prenomina.length; i++) {
//                 //TODO: all 
//                 //if(sucCodes.includes(prenomina[i].sociedad) && divCodes.includes(prenomina[i].division)) {
//                   //console.log('Respuestas: ' + JSON.stringify(prenomina[i]));

//                   if (prenomina[i].Estatus === 2) {
//                     aclara.push([
//                       prenomina[i].Id,
//                       prenomina[i].Periodo,
//                       prenomina[i].NumeroEmpleado,
//                       prenomina[i].NombreCompleto,
//                       prenomina[i].NombreEmpresa,
//                       prenomina[i].TextoDiv,
//                       prenomina[i].Division,
//                       prenomina[i].Comentarios,
//                       prenomina[i].Tipo[0]
//                     ]);
//                   }

//                   if (
//                     prenomina[i].Estatus === 1 ||
//                     prenomina[i].Estatus === 3 ||
//                     prenomina[i].Estatus === 4
//                   ) {
//                     if (prenomina[i].Estatus == 1)
//                       var estatus = "Aceptada por Empleado";
//                     if (prenomina[i].Estatus == 3)
//                       var estatus = "Aclaracion Aceptada";
//                     if (prenomina[i].Estatus == 4)
//                       var estatus = "Aclaracion Negada";
//                     aceptada.push([
//                       prenomina[i].Id,
//                       prenomina[i].Periodo,
//                       prenomina[i].NumeroEmpleado,
//                       prenomina[i].NombreCompleto.trim(),
//                       prenomina[i].NombreEmpresa,
//                       prenomina[i].TextoDiv,
//                       prenomina[i].Division,
//                       prenomina[i].Tipo[0],
//                       estatus,
//                       prenomina[i].Concepto,
//                       prenomina[i].Comentarios,
//                       prenomina[i].Respuesta
//                     ]);
//                   }
//                 //}
//               }
//             }

//             if($.fn.dataTable.isDataTable("#aclaraciones")) {
//                 $("#aclaraciones")
//                 .DataTable()
//                 .clear()
//                 .rows.add(aclara)
//                 .draw();
//                 taclaracion;
//             } else {
//               var taclaracion = $("#aclaraciones").DataTable({
//                 language: {
//                   url:
//                     "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
//                 },
//                 data: aclara,
//                 pageLength: 20,
//                 deferRender: true,
//                 columnDefs: [
//                   {
//                     targets: -1,
//                     defaultContent:
//                       '<a href="javascript:;" class="btn default blue btn-answer"><i class="fa fa-pencil"></i></a>'
//                   },
//                   {
//                     targets: [0],
//                     visible: false
//                   },
//                   {
//                     targets: [6],
//                     visible: false
//                   }
//                 ]
//               });
//             }

//             $("#aclaraciones tbody").on("click", "a", function() {
//               var data = taclaracion.row($(this).parents("tr")).data();
//               //console.log(data);
//               attendModal(data[0], data[2], data[3], data[7]);
//             });

//             if($.fn.dataTable.isDataTable("#aceptadas")) {
//                 $("#aceptadas")
//                 .DataTable()
//                 .clear()
//                 .rows.add(aceptada)
//                 .draw();
//                 taceptadas;
//             } else {
//               var taceptadas = $("#aceptadas").DataTable({
//                 language: {
//                   url:
//                     "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
//                 },
//                 columnDefs: [   
//                   {
//                     targets: -1,
//                     defaultContent:
//                       '<a href="javascript:;" class="btn default green-jungle"><i class="fa fa-search"></i></a>'
//                   },               
//                   {
//                     targets: [0],
//                     visible: false
//                   },
//                   {
//                     targets: [6],
//                     visible: false
//                   },
//                   {
//                     targets: [9],
//                     visible: false
//                   },
//                   {
//                     targets: [10],
//                     visible: false
//                   },
//                   {
//                     targets: [11],
//                     visible: false
//                   }                
//                 ],
//                 data: aceptada,
//                 deferRender: true,
//                 pageLength: 20,
//                 rowCallback: formatEstatusCerradas
//               }); 
//             }

//             $("#aceptadas tbody").on("click", "a", function() {
//               var data = taceptadas.row($(this).parents("tr")).data();
//               //console.log(data);
//               reviewModal(data[0], data[2], data[3], data[9], data[10]);
//             });

//             $("#loading").hide();
//             $("#prenomina").show();
//           },
//           error: function() {
//             //console.log("Algo salio mal");
//             $("#contactsWarning").show();
//             $("#loading").hide();
//           }
//         });
//       }
//       if (xhr.status === 204) {
//         swal(
//           "Opps..",
//           xhr.status +
//             " - No Existen Periodos de Revision de Prenomina Activa. ",
//           "error"
//         )
//           .then(function() {
//             $("#loading").hide();
//             $("#prenomina").show();
//             //window.location.href = "home.html";
//           })
//           .catch(swal.noop);
//       }
//     },
//     error: function(xhr, errMsg, msg) {
//       //console.log(xhr + " " + errMsg + " " + msg);
//     }
//   });
// }

// function attendModal(id, noemp, nombre, comentarios) {
//   swal
//     .queue([
//       {
//         title: "Solicitud de Aclaracion",
//         html:
//           '<div class="row">' +
//           '	<div class="form-group col-md-4">' +
//           "		<label>No. Empleado</label>" +
//           '		<div class="input-group input-icon right">' +
//           '			<span class="input-group-addon">' +
//           '				<i class="fa fa-barcode font-blue"></i>' +
//           "			</span>" +
//           '			<input id="anoempleado" class="input-error form-control" disabled>' +
//           "		</div>" +
//           "	</div>" +
//           '	<div class="form-group col-md-4" hidden>' +
//           "		<label>Id</label>" +
//           '		<div class="input-group input-icon right">' +
//           '			<span class="input-group-addon">' +
//           '				<i class="fa fa-barcode font-blue"></i>' +
//           "			</span>" +
//           '			<input id="aid" class="input-error form-control" disabled>' +
//           "		</div>" +
//           "	</div>" +
//           "</div>" +
//           '<div class="row">' +
//           '	<div class="form-group col-md-8">' +
//           "		<label>Nombre</label>" +
//           '		<div class="input-group input-icon right">' +
//           '			<span class="input-group-addon">' +
//           '				<i class="fa fa-user font-blue"></i>' +
//           "			</span>" +
//           '			<input id="anombre" class="input-error form-control" disabled>' +
//           "		</div>" +
//           "	</div>" +
//           "</div>" +
//           '<div class="row">' +
//           '	<div class="col-md-12">' +
//           '		<textarea class="form-control" rows="8" cols="20" id="acomentarios" disabled></textarea>' +
//           "	</div>" +
//           "</div>" +
//           '<div class="row">' +
//           '	<div class="form-group col-md-12">' +
//           '		<label class="control-label">Respuesta</label>' +
//           '		<textarea id="respuesta" class="form-control" maxlength="140" rows="4" cols="20" onkeyup="keyupFunction()"></textarea>' +
//           "	</div>" +
//           "</div>" +
//           '<div class="row">' +
//           '	<div class="form-group col-md-12">' +
//           '		<label id="leftChar" class="font-green-jungle">140 caracteres restantes</label>' +
//           "	</div>" +
//           "</div>" +

//           '<div class="row">' +
//           '<fieldset onchange="enableButtons()">' +

//           ' <div class="col-md-2">' +
//           ' </div>' +

//           ' <div class="col-md-4">' +

//           '   <div class="row">' +
//           '   <div class="pull-left">' +          
//           '     <input type="checkbox" value="faltas" name="concepto">' +
//           '     <label for="faltas">Faltas</label>' +
//           '   </div>' +
//           '   </div>' +
//           '   <div class="row">' +
//           '   <div class="pull-left">' +
//           '    <input type="checkbox" value="bonos" name="concepto">' +
//           '    <label for="bonos">Bonos</label>' +          
//           '   </div>' +
//           '   </div>' +
//           '   <div class="row">' +
//           '   <div class="pull-left">' +
//           '    <input type="checkbox" value="tiempo_extra" name="concepto">' +
//           '    <label for="tiempo">Tiempo extra</label>' +          
//           '   </div>' +
//           '   </div>' +
//           '   <div class="row">' +
//           '   <div class="pull-left">' +          
//           '    <input type="checkbox" value="primas_vacacionales" name="concepto">' +
//           '    <label for="primas">Primas vacacionales</label>' +
//           '   </div>' +
//           '   </div>' +
//           ' </div>' +          

//           ' <div class="col-md-4">' +
//           '   <div class="row">' +
//           '     <div class="pull-left">' +
//           '       <input type="checkbox" value="vacaciones" name="concepto">' +
//           '       <label for="vacaciones">Vacaciones</label>' +          
//           '     </div>' +
//           '   </div>' +
//           '   <div class="row">' +
//           '     <div class="pull-left">' +
//           '       <input type="checkbox" value="dias_trabajados" name="concepto">' +
//           '       <label for="dias">Días trabajados</label>' +          
//           '     </div>' +
//           '   </div>' +
//           '   <div class="row">' +
//           '     <div class="pull-left">' +
//           '       <input type="checkbox" value="destajos" name="concepto">' +
//           '       <label for="destajos">Destajos</label>' +          
//           '     </div>' +
//           '   </div>' +
//           '   <div class="row">' +
//           '     <div class="pull-left">' +
//           '       <input type="checkbox" value="otros" name="concepto">' +
//           '       <label for="otros">Otros</label>' +          
//           '     </div>' +
//           '   </div>' +
//           ' </div>' +

//           '</fieldset>' +
//           '</div>' +
//           '</div>' +
//           '<div class="modal-footer">' +
//           '	<a href="javascript:;" id="baccept" class="btn btn-lg green disabled" onclick="updateAttend(3); pushNotification();"><i class="fa fa-check"></i> Aceptar Aclaración</a>' +
//           '	<a href="javascript:;" id="breject" class="btn btn-lg red-thunderbird disabled" onclick="updateAttend(4); pushNotification();"><i class="fa fa-close"></i> Rechazar Aclaración</a>' +
//           "</div>",
//         showCloseButton: true,
//         showConfirmButton: false,
//         showCancelButton: false,
//         animation: false,
//         customClass: "animated rubberBand",
//         width: 700,
//         confirmButtonText: "Guardar",
//         cancelButtonText: "Cancelar",
//         cancelButtonColor: "#d33",
//         allowOutsideClick: false,
//         cancelButtonColor: "#d33"
//       }
//     ])
//     .catch(swal.noop);
//   $("#aid").val(id);
//   $("#anoempleado").val(noemp);
//   $("#anombre").val(nombre);
//   $("#acomentarios").val(comentarios);
// }

// function keyupFunction() {

//   let cLength = $("#respuesta").val().length;

//   if (140 - cLength < 30) {
//     $("#leftChar").removeClass();
//     $("#leftChar").addClass('font-red-thunderbird');
//   } else if (140 - cLength < 80) {
//     $("#leftChar").removeClass();
//     $("#leftChar").addClass('font-yellow-crusta');
//   } else {
//     $("#leftChar").removeClass();
//     $("#leftChar").addClass('font-green-jungle');
//   }
  

//   $("#leftChar").text(140 - cLength + ' caracteres restantes');
// }

// function enableButtons() {

//   var values = $('input:checkbox[name="concepto"]:checked')
//                 .map(function() {
//                   return $(this).val();
//                 }).get();

//                 //console.log('Values: ' + values + ' ' + values.length);

//   if(values.length > 0) {
//     $("#baccept").removeClass('disabled');
//     $("#breject").removeClass('disabled');
//   } else {
//     $("#baccept").addClass('disabled');
//     $("#breject").addClass('disabled');
//   }
// }

// /**
//    * PushNotification 
//    * código 106 - PreNóminas
//    */
// function pushNotification() {
//   //console.log('TAG: ' + $("#anoempleado").val());
//   let tag = $("#anoempleado").val();
//   let pushURL = serverUri + '/v1/pushnotification';
  
//   var dPayload = JSON.stringify({
//     tag   : tag,
//     code  : 106
//   });

//   $.ajax({
//     url: pushURL,
//     method: "POST",
//     async: true,
//     headers: {
//       "content-type": "application/json"
//     },
//     processData: false,
//     data: dPayload,
//     success: function(result) {
//       //console.log(result);
//     }
    
//   });
// }

// /**
//  * 
//  * @param { 3: aclaración aceptada, 4: aclaración rechadaza } val 
//  */
// function updateAttend(val) {

//   var values = $('input:checkbox[name="concepto"]:checked')
//                 .map(function() {
//                   return $(this).val();
//                 }).get();

//   var modelo = JSON.stringify({
//     estatus   : val,
//     usuario   : Cookies.get("userAppGsi"),
//     respuesta : $("#respuesta").val(),
//     concepto    : values
//   });

//   $.ajax({
//     url: serverUri + "/v1/solprenomina/" + $("#aid").val(),
//     method: "PUT",
//     async: true,
//     crossDomain: true,
//     headers: {
//       "content-type": "application/json",
//       "cache-control": "no-cache"
//     },
//     processData: false,
//     data: modelo,
//     success: function() {
//       swal({
//         title: "Solicitud Cerrada con Exito.",
//         type: "success",
//         confirmButtonText: "OK",
//         showCloseButton: false,
//         animation: false,
//         customClass: "animated rubberBand",
//         allowOutsideClick: false
//       })
//         .then(function() {
//           window.history.go(0);
//         })
//         .catch(swal.noop);
//       $("#respuesta").val("");
//     },
//     error: function() {
//       swal({
//         title: "Ocurrio un problema verifique su informacion.",
//         type: "error",
//         allowOutsideClick: false
//       }).catch(swal.noop);
//       $("#respuesta").val("");
//     }
//   });
// }

// function fillHistorico(sociedad, division) {

//   let soc = sociedad;
//   let div = division;

//   var rol = Cookies.get("rolAppGsi");

//   if ( rol === "null" ||(rol !== "Gerente" && rol !== "Supervisor" && rol !== "Administrador")) {
//     return;
//   }

//   if (rol === "Supervisor" || rol === "Administrador") {
//     var empresa = Cookies.get("empresaAppGsi");
//     var sucursal = Cookies.get("sucursalAppGsi");

//     var uriReq = serverUri + "/v1/solprenomina/historico?empresa=" + soc + "&sucursal=" + div;
  
//   }

//   console.log('URI_H: ' + uriReq);
//   $.ajax({
//     url: uriReq,
//     method: "GET",
//     headers: {
//       "content-type": "application/json"
//     },
//     success: function(prenomina, statusText, xhr) {

//       var historico = [];
//       var estatus = "";
//       if (prenomina != undefined) {
//         for (var i = 0; i < prenomina.length; i++) {
//           //if(sucCodes.includes(prenomina[i].Sociedad) && divCodes.includes(prenomina[i].Division)) {
//             switch (prenomina[i].Estatus) {
//               case 1:
//                 estatus = "Aceptada por Empleado";
//                 break;
//               case 2:
//                 estatus = "Pendiente de atender";
//                 break;
//               case 3:
//                 estatus = "Aclaracion Aceptada";
//                 break;
//               case 4:
//                 estatus = "Aclaracion Negada";
//                 break;
//               default:
//                 estatus = "";
//                 break;
//             }

//             historico.push([
//               prenomina[i].Id,
//               prenomina[i].Periodo,
//               prenomina[i].NumeroEmpleado,
//               prenomina[i].NombreCompleto.trim(),
//               prenomina[i].NombreEmpresa,
//               prenomina[i].Division,
//               prenomina[i].Tipo[0],
//               prenomina[i].Concepto,
//               estatus,
//               prenomina[i].Comentarios,
//               prenomina[i].Respuesta
//             ]);
//           //}
//         }
//       } 

//       if($.fn.dataTable.isDataTable("#historico")) {
//         $("#historico")
//         .DataTable()
//         .clear()
//         .rows.add(historico)
//         .draw();
//         tHistorico;
//       } else {
//         var tHistorico = $("#historico").DataTable({
//           language: {
//             url:
//               "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
//           },
//           columnDefs: [   
//             {
//               targets: -1,
//               defaultContent:
//                 '<a href="javascript:;" class="btn default green-jungle"><i class="fa fa-search"></i></a>'
//             },            
//             {
//               targets: [0],
//               visible: false
//             },
//             {
//               targets: [6],
//               visible: false
//             },
//             {
//               targets: [7],
//               visible: false
//             }               
//           ],
//           data: historico,
//           deferRender: true,
//           pageLength: 20,
//           rowCallback: formatEstatusHistorico
//         }); 
//       }

//       $("#historico tbody").on("click", "a", function() {
//         var data = tHistorico.row($(this).parents("tr")).data();
//         //console.log(data);
//         // id, noemp, nombre, comentarios, respuesta
//         reviewModal(data[0], data[2], data[3], data[9], data[10]);
//       });

//     },
//     error: function(xhr, errMsg, msg) {
//       //console.log(xhr + " " + errMsg + " " + msg);
//     }
//   });
// }

// function formatEstatusCerradas(row, data, index) {

//   switch(data[8]) {
//     case "Aclaracion Negada":
//     $("td:eq(6)", row)
//         .addClass("bold font-red-thunderbird");
//     break;
//     case "Aclaracion Aceptada":
//     $("td:eq(6)", row)
//         .addClass("bold font-green-jungle");
//     break;
//     case "Aceptada por Empleado":
//     $("td:eq(6)", row)
//         .addClass("bold font-green-jungle");
//     break;
//   }
// }

// function formatEstatusHistorico(row, data) {
//   switch(data[8]) {
//     case "Aclaracion Negada":
//     $("td:eq(5)", row)
//         .addClass("bold font-red-thunderbird");
//     break;
//     case "Aclaracion Aceptada":
//     $("td:eq(5)", row)
//         .addClass("bold font-green-jungle");
//     break;
//     case "Pendiente de atender":
//     $("td:eq(5)", row)
//         .addClass("bold font-yellow-crusta");
//     break;
//     case "Aceptada por Empleado":
//     $("td:eq(5)", row)
//         .addClass("bold font-green-jungle");
//     break;
//   }
// }

// function reviewModal(id, noemp, nombre, comentarios, respuesta) {
//   swal
//     .queue([
//       {
//         title: "Solicitud de Aclaracion",
//         html:
//           '<div class="row">' +
//           '	<div class="form-group col-md-4">' +
//           "		<label>No. Empleado</label>" +
//           '		<div class="input-group input-icon right">' +
//           '			<span class="input-group-addon">' +
//           '				<i class="fa fa-barcode font-blue"></i>' +
//           "			</span>" +
//           '			<input id="anoempleado" class="input-error form-control" disabled>' +
//           "		</div>" +
//           "	</div>" +
//           '	<div class="form-group col-md-4" hidden>' +
//           "		<label>Id</label>" +
//           '		<div class="input-group input-icon right">' +
//           '			<span class="input-group-addon">' +
//           '				<i class="fa fa-barcode font-blue"></i>' +
//           "			</span>" +
//           '			<input id="aid" class="input-error form-control" disabled>' +
//           "		</div>" +
//           "	</div>" +
//           "</div>" +
//           '<div class="row">' +
//           '	<div class="form-group col-md-8">' +
//           "		<label>Nombre</label>" +
//           '		<div class="input-group input-icon right">' +
//           '			<span class="input-group-addon">' +
//           '				<i class="fa fa-user font-blue"></i>' +
//           "			</span>" +
//           '			<input id="anombre" class="input-error form-control" disabled>' +
//           "		</div>" +
//           "	</div>" +
//           "</div>" +
//           '<div class="row">' +
//           '	<div class="col-md-12">' +
//           '		<textarea class="form-control" rows="8" cols="20" id="acomentarios" disabled></textarea>' +
//           "	</div>" +
//           "</div>" +
//           '<div class="row">' +
//           '	<div class="form-group col-md-12">' +
//           '		<label class="control-label">Respuesta</label>' +
//           '		<textarea id="respuesta" class="form-control" maxlength="140" rows="4" cols="20" onkeyup="keyupFunction()" disabled></textarea>' +
//           "	</div>" +
//           "</div>" +
//           '<div class="modal-footer">' +
//           "</div>",
//         showCloseButton: true,
//         showConfirmButton: false,
//         showCancelButton: false,
//         animation: false,
//         customClass: "animated rubberBand",
//         width: 700,
//         confirmButtonText: "Guardar",
//         cancelButtonText: "Cancelar",
//         cancelButtonColor: "#d33",
//         allowOutsideClick: false,
//         cancelButtonColor: "#d33"
//       }
//     ])
//     .catch(swal.noop);
//   $("#aid").val(id);
//   $("#anoempleado").val(noemp);
//   $("#anombre").val(nombre);
//   $("#acomentarios").val(comentarios);
//   $("#respuesta").val(respuesta);
// }
