$(document).ready(function() {
    loadMensajesPrevios();
    getEmpresas();
  });

function validateData() {

    let suffix;
    let optRadio = $('input[name=optionsRadios]:checked').val();

    if (optRadio === 'ani') {
        suffix = '_ani';
    } else {
        suffix = '_cum';
    }

    postCartelImg(suffix, optRadio)    
}

function crearMensajeFelNuevo(optRadio, url, blobName) {

    let tipo = optRadio === 'ani' ? 1 : 2;

    let ModeloMensajeFelicitacion = {
        titulo          : $("#tituloMensajeFel").val(),
        mensaje         : $("#cuerpoMensajeFel").val(),
        anio            : $("#anioMensajeFel").val(),
        mes             : $("#mesMensajeFel").val(),
        tipo            : tipo,
        empresa         : $("select#empresas_fel option:checked").val(),
        nombreEmpresa   : $("#empresas_fel :selected").text(),
        url             : url,
        blobName        : blobName
    }

    return ModeloMensajeFelicitacion;
}

function postCartelImg(suffix, optRadio) {
    console.log(suffix + ' ' + optRadio);
    $.blockUI({
        message : '<h1>Guardando cartel...</h1>',
        css     : blockUiCssOptions
      });

    var form = document.getElementById('form_cartel');

    form.onsubmit = function(event) {
        event.preventDefault();

        var formData = new FormData(document.getElementById('form_cartel'));

        let blobName = 'img_' + $("select#empresas_fel option:checked").val() + '_' + $("#mesMensajeFel").val() + '_' + $("#anioMensajeFel").val() + suffix;
       
        console.log('Cartel name: ' + blobName);
        
        $.ajax({
            url: serverUri + '/v1/blob',
            type: 'POST',
            data: formData,
            cache: false,
            contentType: false,
            processData: false,
            crossDomain: true,
            headers: {
                "upfile"    : blobName,
                "container" : "felicitaciones",
              },
            success: function(data, statusText, xhr) {
                console.log(data.url);

                uploadFelicitacion(optRadio, data.url, blobName);

            },
            error:function(xhr,textStatus,err){
                console.log(err +  ' ' + textStatus);
                $.unblockUI();
                swal({
                    title: "Ocurrio un problema al subir la imagen",
                    type: "error",
                    confirmButtonText: "Cancelar",
                    allowOutsideClick: false
                }).catch(swal.noop);
            }
        });
    }
}

function setMessage() {
    $("#titleFel").text($("#tituloMensajeFel").val());

    $("#msgFel").text($("#cuerpoMensajeFel").val());
}

function uploadFelicitacion(optRadio, url, blobName) {

    let modelToSave = crearMensajeFelNuevo(optRadio, url, blobName);

    $.blockUI({
        message : "<h1>Creando mensaje....</h1>",
        css     : blockUiCssOptions
    });

    $.ajax({
        url : serverUri + "/v1/aniversarios",
        method : "POST",
        async : true,
        crossDomain: true,
        headers : {
            "content-type": "application/json",
            "cache-control": "no-cache"
        },
        processData : false,
        data : JSON.stringify(modelToSave),
        success : function(data, statusText, xhr) {
            $.unblockUI();

            switch (xhr.status) {
                case 204:
                    mensajeRepetido(modelToSave.ano, modelToSave.mes);
                    break;
                default:
                    mensajeCreado();
                    break;
            }
        },
        error: function() {
            $.unblockUI();
            swal({
              title: "Ocurrio un problema intente de nuevo.",
              type: "error",
              allowOutsideClick: false
            }).then(function() {
                location.reload();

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
        $("#anioMensajeFel").val("2018");
        $("#mesMensajeFel").val("1");
        $("#tituloMensajeFel").val("");
        $("#cuerpoMensajeFel").val("");

        loadMensajesPrevios();
      }).then(function() {
        location.reload();

    }).catch(swal.noop);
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
            $("#empresas_fel").append(
                `<option value="${empresa.Sociedad}"> ${
                    empresa.NombreEmpresa
                } </option>`
            );
        });
        document.getElementById("empresas_fel").value = Cookies.get('empresaAppGsi');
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

function previewImageFel(event) {

    let fSize = $('#inputfileFel')[0].files[0].size;

    console.log('File size: ' + fSize);

    if (fSize > 2097152) {
        alert('La imagen que intentas subir es demasiado grande, intenta con una más pequeña');
        location.reload();
        return;
    }

    var x = document.getElementById("text_block_fel");
    
    if (x.style.display === "none") {
        x.style.display = "block";
    } else {
        x.style.display = "none";
    }

    var y = document.getElementById("tooltip");
    if (y.style.display === "none") {
        y.style.display = "block";
    } else {
        y.style.display = "none";
    }

    var reader = new FileReader();

    reader.onload = function(){

        var img = new Image;
        img.onload = function() {
            console.log("The width of the image is " + img.width + "px.");
            console.log("The height of the image is " + img.height + "px.");
        };
        img.src = reader.result;

        var output = document.getElementById('output_image_fel');
        output.src = reader.result;
    }

    reader.readAsDataURL(event.target.files[0]);

    var z = document.getElementById("btn_submit");
    if (z.style.display === "none") {
        z.style.display = "block";
    } else {
        z.style.display = "none";
    }
}

function loadMensajesPrevios() {

    let urlHist;

    if (Cookies.get('rolAppGsi') === 'Administrador') {
        urlHist = serverUri + "/v1/aniversarios/h/";
    } else {
        urlHist = serverUri + "/v1/aniversarios/h/?empresa=" + Cookies.get('empresaAppGsi');
    }

    $.ajax({
      url: urlHist,
      method: "GET",
      async: true,
      crossDomain: true,
      headers: {
        "content-type": "application/json",
        "cache-control": "no-cache"
      },
      processData: false,
      success: function(data, statusText, xhr) {
        console.log('data ' + JSON.stringify(data));
        renderTableMensajes(data);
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

  function renderTableMensajes(data) {
    $('#tableMensajes tbody tr').remove();
    var mensajes = [];
    if(data.length > 0) {
        data.forEach(element => {
            mensajes.push([
                element.id,                                                     // [0]
                element.titulo,                                                 // [1]
                element.mensaje,                                                // [2]                 
                element.tipo === 1 ? 'Aniversario' : 'Cumpleaños',              // [3]
                `${pickMonth(element.mes)} / ${element.anio}`,                  // [4]
                element.nombreEmpresa,                                          // [5]
                element.blobName,                                               // [6]
                element.urlCartel                                               // [7]
            ]);
        });
    }
  
    if ($.fn.dataTable.isDataTable("#tableMensajes")) {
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
                    targets: [6],
                    visible: false
                },
                {
                    targets: [7],
                    visible: false
                }
                ],
            data: mensajes,
            deferRender: true,
            pageLength: 20,
        });
    }

    $("#tableMensajes tbody").on("click", "a", function() {
        var data = table.row($(this).parents("tr")).data();
        attendModal(data[0], data[1], data[2], data[3], data[6], data[7]);
    });
  }

  function attendModal(id, title, message, tipo, blobName, urlCartel) {
    swal
      .queue([
        {
          title: "Cartel de felicitación",
          html:
            '<div class="row">' +
            '<div class="col-md-12">' +
            '   <div class="col-md-3"></div>' +
            '       <div class="col-md-6" style="background-color:whitesmoke; text-align: center">' +
            '           <br>' +
            '               <div class="containerpreview">' +
            '                   <img src="assets/global/img/mockup.png" alt="mockup" style="max-height: 512px">' +
            '                   <div class="previewmodal"> ' +
            '                       <img id="output_image_cartel_modal" style="max-height: 382px"/>' +
            '                        <div id="text-block" class="text-block">' +
            '                            <h4 id="periodicoTitleModal">En esta sección</h4>' +
            '                            <h5 id="periodicoMsgModal">Puedes mandar un mensaje opcional</h5>' +
            '                        </div>' +
            '                   </div>' +
            '                   <p id="cartelName"></p>' +
            '               </div>' +
            '           <br>' +
            '       </div>' +
            '   </div>' +
            '</div>' +
            '</div>' +
            '<div class="modal-footer">' +
            `	<a href="javascript:;" id="breject" class="btn btn-lg red-thunderbird" onclick="deleteCartel(${id})"><i class="fa fa-close"></i> Eliminar</a>` +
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
    $("#output_image_cartel_modal").attr("src", urlCartel);
    $("#cartelName").text(blobName);
    if (title === undefined || message === undefined) {
        $("#periodicoTitleModal").hide();
        $("#periodicoMsgModal").hide();
    } else {
        $("#periodicoTitleModal").text(title);
        $("#periodicoMsgModal").text(message);
    }
}

function deleteCartel(id) {
    $.blockUI({
        message : '<h1>Eliminando cartel...</h1>',
        css     : blockUiCssOptions
      });

    let bName = $("#cartelName").text();

    let blobToDelete = JSON.stringify({
        blobName    : bName + '.png',
        container   : 'felicitaciones'
    });

    $.ajax({
        url     : serverUri + "/v1/blob",
        method  : 'DELETE',
        data    : blobToDelete,
        async   : true,
        crossDomain: true,
        headers: {
            "content-type": "application/json"
        },
        success : function(result) {
            swal({
                title: result.message,
                type: 'success',
                allowOutsideClick: false
            })
            .then(function() {

                $.ajax({
                    url     : serverUri + "/v1/aniversarios?cartel=" + id,
                    method  : 'DELETE',
                    crossDomain: true,
                    headers: {
                        "content-type": "application/json"
                    },
                    success: function(result) {
                        $.unblockUI();
                        swal({
                            title: result.message,
                            type: 'success',
                            allowOutsideClick: false
                        })
                        .then(function() {
                            loadMensajesPrevios();
                        })
                        .catch(swal.noop); 
                    },
                    error: function (result) {  
                        $.unblockUI();                  
                        swal({
                                title: "Error al eliminar cartel",
                                type: 'error',
                                allowOutsideClick: false
                            }).catch(swal.noop);
                    }
                });
                
            })
            .catch(swal.noop);
        },
        error: function (result) { 
            $.unblockUI();                   
            swal({
                    title: "Error al eliminar cartel",
                    type: 'error',
                    allowOutsideClick: false
                }).catch(swal.noop);
        }
    });
}

  function pickMonth(pos) {

    let Months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

    return Months[pos - 1];
  }