$(document).ready(function() {
  var rol = Cookies.get("rolAppGsi");
  var name = Cookies.get("userAppGsi");
  console.log(rol);
  // Administrador  = Administrador
  // Gerente        = Director
  // Supervisor     = Encargado de nómina

  if (rol === "Administrador" && name === "Administrador") {
    $("#siteNavbar ul")
      .empty()
      .append(

        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown">' +
        '<a href="javascript:;">' +
        '<i class="fa fa-users"></i>' +
        "<span>Usuarios</span>" +
        "</a>" +
        '<ul class="dropdown-menu pull-left">' +
        "<li>" +
        '<a href="usuario.html">' +
        '<i class="fa fa-user font-dark"></i> Usuario </a>' +
        "</li>" +
        "<li>" +
        '<a href="roles.html">' +
        '<i class="fa fa-puzzle-piece font-dark"></i> Roles </a>' +
        "</li>" +
        "</ul>" +
        "</li>" +

        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="nomina.html">' +
        '<i class="fa fa-usd"></i>' +
        "<span>Nóminas</span>" +
        "</a>" +
        "</li>" +

        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="tips.html">' +
        '<i class="fa fa-tripadvisor"></i>' +
        "<span>Tips</span>" +
        "</a>" +
        "</li>" +
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="mensajeDireccion.html">' +
        '<i class="fa fa-file-text"></i>' +
        "<span>Mensaje de dirección</span>" +
        "</a>" +
        "</li>" +
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="periodicoMural.html">' +
        '<i class="fa fa-newspaper-o"></i>' +
        "<span>Periódico Mural</span>" +
        "</a>" +
        "</li>" +

        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown">' +
        '<a href="javascript:;">' +
        '<i class="fa fa-envelope-open"></i>' +
        "<span>GSI Te escucha</span>" +
        "</a>" +
        '<ul class="dropdown-menu pull-left">' +
        "<li>" +
        '<a href="buzonQuejas.html">' +
        '<i class="fa fa-puzzle-piece font-dark"></i> Buzones </a>' +
        "</li>" +
        "<li>" +
        '<a href="enviopush.html">' +
        '<i class="fa fa-puzzle-piece font-dark"></i> Mensajes </a>' +
        "</li>" +
        "<li>" +
        '<a href="encuestas.html">' +
        '<i class="fa fa-puzzle-piece font-dark"></i> Resultados </a>' +
        "</li>" +
        "<li>" +
        '<a href="resultados.html">' +
        '<i class="fa fa-puzzle-piece font-dark"></i> Clima Laboral </a>' +
        "</li>" +
        "</ul>" +
        "</li>" +

        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown">' +
        '<a href="dashboardA.html">' +
        '<i class="fa fa-line-chart"></i>' +
        "<span>Dashboard</span>" +
        "</a>" +
        "</li>" +
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown">' +
        '<a href="aniversarios.html">' +
        '<i class="fa fa-birthday-cake"></i>' +
        "<span>Felicitaciones</span>" +
        "</a>" +
        "</li>"
      );
  }

  if (rol === "Administrador" && name !== "Administrador") {
    $("#siteNavbar ul")
      .empty()
      .append(

        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown">' +
        '<a href="javascript:;">' +
        '<i class="fa fa-users"></i>' +
        "<span>Usuarios</span>" +
        "</a>" +
        '<ul class="dropdown-menu pull-left">' +
        "<li>" +
        '<a href="usuario.html">' +
        '<i class="fa fa-user font-dark"></i> Usuario </a>' +
        "</li>" +
        "<li>" +
        '<a href="roles.html">' +
        '<i class="fa fa-puzzle-piece font-dark"></i> Roles </a>' +
        "</li>" +
        "</ul>" +
        "</li>" +

        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="nomina.html">' +
        '<i class="fa fa-usd"></i>' +
        "<span>Nóminas</span>" +
        "</a>" +
        "</li>" +

        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="tips.html">' +
        '<i class="fa fa-tripadvisor"></i>' +
        "<span>Tips</span>" +
        "</a>" +
        "</li>" +
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="mensajeDireccion.html">' +
        '<i class="fa fa-file-text"></i>' +
        "<span>Mensaje de dirección</span>" +
        "</a>" +
        "</li>" +
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="periodicoMural.html">' +
        '<i class="fa fa-newspaper-o"></i>' +
        "<span>Periódico Mural</span>" +
        "</a>" +
        "</li>" +

        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown">' +
        '<a href="javascript:;">' +
        '<i class="fa fa-envelope-open"></i>' +
        "<span>GSI Te escucha</span>" +
        "</a>" +
        '<ul class="dropdown-menu pull-left">' +
        "<li>" +
        '<a href="buzonQuejas.html">' +
        '<i class="fa fa-puzzle-piece font-dark"></i> Buzones </a>' +
        "</li>" +
        "<li>" +
        '<a href="encuestas.html">' +
        '<i class="fa fa-puzzle-piece font-dark"></i> Resultados </a>' +
        "</li>" +
        "<li>" +
        '<a href="resultados.html">' +
        '<i class="fa fa-puzzle-piece font-dark"></i> Clima Laboral </a>' +
        "</li>" +
        "</ul>" +
        "</li>" +
        "<li>" +
        
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown">' +
        '<a href="dashboardA.html">' +
        '<i class="fa fa-line-chart"></i>' +
        "<span>Dashboard</span>" +
        "</a>" +
        "</li>" +
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown">' +
        '<a href="aniversarios.html">' +
        '<i class="fa fa-birthday-cake"></i>' +
        "<span>Felicitaciones</span>" +
        "</a>" +
        "</li>"
      );
  }

  if (rol === "AdministradorGSI") {
    $("#siteNavbar ul")
      .empty()
      .append(

        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="tips.html">' +
        '<i class="fa fa-tripadvisor"></i>' +
        "<span>Tips</span>" +
        "</a>" +
        "</li>" +
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="mensajeDireccion.html">' +
        '<i class="fa fa-file-text"></i>' +
        "<span>Mensaje de dirección</span>" +
        "</a>" +
        "</li>" +
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="periodicoMural.html">' +
        '<i class="fa fa-newspaper-o"></i>' +
        "<span>Periódico Mural</span>" +
        "</a>" +
        "</li>" +
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown">' +
        '<a href="aniversarios.html">' +
        '<i class="fa fa-birthday-cake"></i>' +
        "<span>Felicitaciones</span>" +
        "</a>" +
        "</li>"
      );
  }

  if (rol === "Supervisor" || rol === "SupervisorB") {
    $("#siteNavbar ul")
      .empty()
      .append(
          '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
          '<a href="nomina.html">' +
          '<i class="fa fa-usd"></i>' +
          "<span>Nóminas</span>" +
          "</a>" +
          "</li>"
      );
  }

  if (rol === 'Gerente') {
    $("#siteNavbar ul")
      .empty()
      .append(
          '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown">' +
          '<a href="dashboardA.html">' +
          '<i class="fa fa-line-chart"></i>' +
          "<span>Dashboard</span>" +
          "</a>" +
          "</li>" 
      );
  }

  if (rol === 'Buzon') {
    $("#siteNavbar ul")
      .empty()
      .append(
          '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
          '<a href="buzonQuejas.html">' +
          '<i class="fa fa-envelope-open"></i>' +
          "<span>GSI Te escucha</span>" +
          "</a>" +
          "</li>" 
      );
  }
});
