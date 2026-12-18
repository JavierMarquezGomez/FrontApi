$(document).ready(function() {
    getPeriodicoHistorico();
});

$(function() {
    $('input[name="datefilter"]').daterangepicker({
        autoUpdateInput: false,
        locale: {
            cancelLabel: 'Clear'
        }
    });
  
    $('input[name="datefilter"]').on('apply.daterangepicker', function(ev, picker) {
        $(this).val(picker.startDate.format('MM/DD/YYYY') + ' - ' + picker.endDate.format('MM/DD/YYYY'));
    });
  
    $('input[name="datefilter"]').on('cancel.daterangepicker', function(ev, picker) {
        $(this).val('');
    });
});

function setMessage() {
    $("#periodicoTitle").text($("#tituloPeriodico").val());

    $("#periodicoMsg").text($("#mensajePeriodico").val());
}

function previewImage(event) {

    let fSize = $('#inputfile')[0].files[0].size;
    console.log('File size: ' + fSize);

    if (fSize > 2097152) {
        alert('La imagen que intentas subir es demasiado grande, intenta con una más pequeña');
        location.reload();
        return;
    }

    var reader = new FileReader();

    reader.onload = function() {

        var img = new Image;

        img.src = reader.result;

        img.onload = function() {
            console.log("The width of the image is " + img.width + "px.");
            console.log("The height of the image is " + img.height + "px.");

            if(validateDimensions(img) === false) {
                alert('La imagen que intentas subir excede las dimensiones recomendadas, intenta con otra imagen');
                location.reload();
                return;
            } else {
                var output = document.getElementById('output_image_cartel');
                output.src = reader.result;

                toggleView();
            }
        };
    }

    reader.readAsDataURL(event.target.files[0]);
}

function validateDimensions(preview) {
    return (preview.width >= 500 && preview.width <= 850) && (preview.height >= 888 && preview.height <= 1509);
}

function toggleView() {

    var x = document.getElementById("text-block");
    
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

    var z = document.getElementById("btn_submit_cartel");
    
    if (z.style.display === "none") {
        z.style.display = "block";
    } else {
        z.style.display = "none";
    }
}

function validateData() {
    var x = document.getElementById("daterange").value;

    if(x.length === 0) {
        alert('Necesitas ingresar un rango de fechas para la vigencia de este cartel.');
    } else {
        var dates = x.split(' - ');
        postCartelImg(dates);
    }
}

function postCartelImg(dates) {
    $.blockUI({
        message : '<h1>Guardando cartel...</h1>',
        css     : blockUiCssOptions
      });

    var form = document.getElementById('form_cartel');

    form.onsubmit = function(event) {
        event.preventDefault();

        var formData = new FormData(document.getElementById('form_cartel'));

        let time = new Date().toLocaleTimeString('es-ES', { hour: "numeric", minute: "numeric", second: "numeric"});

        let timeFormat = time.split(':');

        let timeOfCommit = timeFormat[0] + 'h' + timeFormat[1] + 'm' + timeFormat[2] + 's'; // ej, 08h45m12s


        var prefix = dates[0].split('/').join('');
        var suffix = dates[1].split('/').join('');
        var blobName = 'img_'+ prefix + '_' + suffix + '_' + timeOfCommit;

        console.log('Cartel name: ' + blobName);
        
        $.ajax({
            url: serverUri + '/v1/blob',
            type: 'POST',
            data: formData,
            cache: false,
            contentType: false,
            processData: false,
            headers: {
                "upfile"    : blobName,
                "container" : "periodico",
              },
            success: function(data, statusText, xhr) {
                console.log(data.url);

                uploadCartel(dates, data.url, blobName);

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

function uploadCartel(dates, url, blobName) {

    let cartel = JSON.stringify({
        title       : $("#tituloPeriodico").val(),
        message     : $("#mensajePeriodico").val(),
        dateFrom    : dates[0],
        dateTo      : dates[1],
        urlCartel   : url,
        blobName    : blobName
    });

    console.log(cartel);

    $.ajax({
        url     : serverUri + "/v1/periodico",
        method  : 'POST',
        data    : cartel,
        async: true,
        crossDomain: true,
        headers: {
            "content-type": "application/json"
        },
        success: function(result) {
            pushNotification();
            $.unblockUI();
            console.log(result.message);
            swal({
                title: "Cartel creado con éxito",
                type: "success",
                confirmButtonText: "OK",
                showCloseButton: false,
                animation: true,
                allowOutsideClick: false
              })
              .then(function() {
                location.reload();

            })
            .catch(swal.noop); 
        }
    })
}

function getPeriodicoHistorico() {

    $.ajax({
        url     : serverUri + "/v1/periodico",
        method  : 'GET',
        headers: {
            "content-type": "application/json"
        },
        success: function(periodico, statusText, xhr) {

            let historico = [];
            let estatus = "";

            if (periodico !== undefined) {
                for (let i = 0; i < periodico.length; i++) {
                    const element = periodico[i];

                    switch (element.isActive) {
                        case true:
                            estatus = "Vigente";
                            break;
                    
                        default:
                            estatus = "Caducado";
                    };

                    historico.push([
                        element.id,
                        element.title,
                        element.message,
                        element.dateFrom,
                        element.dateTo,
                        element.urlCartel,
                        estatus,
                        element.blobName
                    ]);
                }
            } else {
                $("#tablePeriodico")
                    .DataTable()
                    .clear()
                    .draw();
            }

            if ($.fn.dataTable.isDataTable("#tablePeriodico")) {
                $("#tablePeriodico")
                .DataTable()
                .clear()
                .rows.add(historico)
                .draw();
                tHistorico;
            } else {

                var tHistorico = $("#tablePeriodico").DataTable({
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
                        }
                    ],
                    data: historico,
                    deferRender: true,
                    pageLength: 20,
                    rowCallback: formatEstatusHistorico
                    });
            }

            $("#tablePeriodico tbody").on("click", "a", function() {
                var data = tHistorico.row($(this).parents("tr")).data();
                attendModal(data[0], data[1], data[2], data[5], data[7]);
            });

        },
        error : function() {
            swal({
                title: "Ocurrio un problema al cargar el historial de Periodico Mural",
                type: "error",
                allowOutsideClick: false
              }).catch(swal.noop);
        }

    });
}

function attendModal(id, title, message, urlCartel, blobName) {
    swal
      .queue([
        {
          title: "Cartel para periódico mural",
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
            `	<a href="javascript:;" id="breject" class="btn btn-lg red-thunderbird" onclick="deleteCartel(${id});"><i class="fa fa-close"></i> Eliminar</a>` +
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
        container   : 'periodico'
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
                    url     : serverUri + "/v1/periodico?cartel=" + id,
                    method  : 'DELETE',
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
                            getPeriodicoHistorico();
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

/**
   * PushNotification 
   * código 109 - Periódico Mural
   */
function pushNotification() {
    let tag = 'all';
    let pushURL = serverUri + '/v1/pushnotification';
    
    var dPayload = JSON.stringify({
      tag   : tag,
      code  : 109,
      message : "Nuevo Contenido en Periodico Mural"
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

function formatEstatusHistorico(row, data, index) {

    switch(data[6]) {
      case "Caducado":
      $("td:eq(4)", row)
          .addClass("bold font-red-thunderbird");
      break;
      case "Vigente":
      $("td:eq(4)", row)
          .addClass("bold font-green-jungle");
      break;
    }
  }