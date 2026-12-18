google.charts.load("visualization", "1.0", { packages: ["corechart"] });
google.charts.load("current", { packages: ["bar"] });
moment.locale("es");
let empresa, sucursal;

$.blockUI({
  message: "<h1>Calculando....</h1>",
  css: blockUiCssOptions
});

google.charts.setOnLoadCallback(drawCharts);

function drawCharts() {
  getUsuarios("", "", function(usuarios) {
    console.log("USUARIOS: " + JSON.stringify(usuarios));
    var data = new google.visualization.DataTable();
    data.addColumn("string", "Estatus");
    data.addColumn("number", "Usuarios");
    data.addRow(["Activos", usuarios.activos]);
    data.addRow(["Inactivos", usuarios.usuarios - usuarios.activos]);
    var options = {
      title: "USUARIOS EN SAPITO",
      subtitle: "Activos e Inactivos",
      legend: { position: "bottom" },
      height: 350,
      fontSize: 15,
      is3D: true,
      colors: ["#26C281", "#D91E18"]
    };
    var chart = new google.visualization.PieChart(
      document.getElementById("chartUsuariosActivos")
    );
    chart.draw(data, options);
  }); //End getUsuarios

  getEstatusSolprenomina(function(meses) {
    var data = new google.visualization.DataTable();
    data.addColumn("string", "Mes");
    data.addColumn("number", "Automáticas");
    data.addColumn("number", "Aceptadas");
    data.addColumn("number", "Revisión");

    var mesActual = new Date().getMonth() + 1;
    for (var j = 1; j <= mesActual; j++) {
      data.addRow([
        moment(meses[j - 1].mes, "MM").format("MMMM"),
        meses[j - 1].automatico,
        meses[j - 1].aceptadas,
        meses[j - 1].revisiones
      ]);
    }
    var options = {
      chart: {
        title: "Estatus de las pre-nóminas",
        subtitle: "Automáticas,Aceptadas,Revisión"
      },
      legend: { position: "in" },
      animation: {
        startup: true,
        duration: 1000
      },
      height: 350,
      colors: ["#D91E18", "#26C281", "#F3C200"]
    };
    var chart = new google.charts.Bar(
      document.getElementById("chartSolicitudesEstatus")
    );
    chart.draw(data, google.charts.Bar.convertOptions(options));
  }); //End getEstatusSolprenomina

  getTopRevisiones(1, function(usuarios) {
    let revisiones = [];
    for (var i = 0; i < usuarios.length; i++) {
      revisiones.push([
        usuarios[i].numeroempleado,
        $.trim(usuarios[i].nombrecompleto),
        usuarios[i].sociedad,
        usuarios[i].division,
        usuarios[i].total
      ]);
    }
    $("#tableTopRevisionAsc").DataTable({
      language: {
        url: "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
      },
      data: revisiones,
      paging: false,
      info: false
    });
  }); //End getTopRevisiones Asc
  
  getTopRevisiones(0, function(usuarios) {
    let datos = [];
    for (var i = 0; i < usuarios.length; i++) {
      datos.push([
        usuarios[i].numeroempleado,
        $.trim(usuarios[i].nombrecompleto),
        usuarios[i].sociedad,
        usuarios[i].division,
        usuarios[i].total
      ]);
    }
    $("#tableTopRevisionDesc").DataTable({
      language: {
        url: "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
      },
      data: datos,
      paging: false,
      info: false
    });
  }); //End getTopRevisiones Desc

  getSupervisoresRevisan(3, function(usuarios) {
    let datos = [];
    for (var i = 0; i < usuarios.length; i++) {
      datos.push([
        usuarios[i].numeroempleado,
        $.trim(usuarios[i].nombre),
        usuarios[i].sociedad,
        usuarios[i].division,
        usuarios[i].total
      ]);
    }
    $("#tableTopSupervisoresAprueban").DataTable({
      language: {
        url: "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
      },
      data: datos,
      paging: false,
      info: false
    });
  }); //End getSupervisores aceptan
  getSupervisoresRevisan(4, function(usuarios) {
    let datos = [];
    for (var i = 0; i < usuarios.length; i++) {
      datos.push([
        usuarios[i].numeroempleado,
        $.trim(usuarios[i].nombre),
        usuarios[i].sociedad,
        usuarios[i].division,
        usuarios[i].total
      ]);
    }
    $("#tableTopSupervisoresNiegan").DataTable({
      language: {
        url: "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
      },
      data: datos,
      paging: false,
      info: false
    });
  }); //End getSupervisores niegan
  getSupervisoresNoRevisan(function(usuarios) {
      let datos = [];
    for (var i = 0; i < usuarios.length; i++) {
        console.log(usuarios[i]);
      datos.push([
        usuarios[i].numeroempleado,
        $.trim(usuarios[i].nombre),
        usuarios[i].sociedad,
        usuarios[i].division,
        usuarios[i].total
      ]);
    }
    $("#tableTopSupervisoresNoRevisan").DataTable({
      language: {
        url: "http://cdn.datatables.net/plug-ins/9dcbecd42ad/i18n/Spanish.json"
      },
      data: datos,
      paging: false,
      info: false
    });
  }); //End getSupervisores no revisan
  $.unblockUI();
} //End drawCharts

//Subs

//AJAX CALLS
function getUsuarios(sociedad, division, callback) {
  credenciales = {
    sociedad: sociedad,
    division: division
  };
  $.ajax({
    url: serverUri + "/v1/dashboard/usuarios",
    method: "GET",
    data: JSON.stringify(credenciales),
    headers: {
      "content-type": "application/json"
    },
    success: callback,
    error: function(xhr, textStatus, err) {
      swal(
        "Opps..",
        xhr.status +
          " - No se pudieron obtener los usuarios. " +
          textStatus +
          " " +
          err,
        "error"
      );
    }
  });
} //FIN getUsuarios

function getEstatusSolprenomina(callback) {
  $.ajax({
    url: serverUri + "/v1/dashboard/solprenomina",
    method: "GET",
    headers: {
      "content-type": "application/json"
    },
    success: callback,
    error: function(xhr, textStatus, err) {
      swal(
        "Opps..",
        xhr.status +
          " - No se pudieron obtener los usuarios. " +
          textStatus +
          " " +
          err,
        "error"
      );
    }
  });
} //FIN getEstatusSolprenomina

function getTopRevisiones(orientacion, callback) {
  $.ajax({
    url: serverUri + "/v1/dashboard/revisiones",
    method: "GET",
    headers: {
      "content-type": "application/json",
      orientacion: orientacion
    },
    success: callback,
    error: function(xhr, textStatus, err) {
      swal(
        "Opps..",
        xhr.status +
          " - No se pudieron obtener el Top de revisiones. " +
          textStatus +
          " " +
          err,
        "error"
      );
    }
  });
}

function getSupervisoresRevisan(estatus, callback) {
  $.ajax({
    url: serverUri + "/v1/dashboard/atendidas",
    method: "GET",
    headers: {
      "content-type": "application/json",
      estatus: estatus
    },
    success: callback,
    error: function(xhr, textStatus, err) {
      swal(
        "Opps..",
        xhr.status +
          " - No se pudieron obtener el Top de supervisores que atienden solicitudes. " +
          textStatus +
          " " +
          err,
        "error"
      );
    }
  });
}

function getSupervisoresNoRevisan(callback) {
  $.ajax({
    url: serverUri + "/v1/dashboard/solprenomina/supervisores",
    method: "GET",
    headers: {
      "content-type": "application/json"
    },
    success: callback,
    error: function(xhr, textStatus, err) {
      swal(
        "Opps..",
        xhr.status +
          " - No se pudieron obtener el Top de supervisores que no atienden solicitudes. " +
          textStatus +
          " " +
          err,
        "error"
      );
    }
  });
}
