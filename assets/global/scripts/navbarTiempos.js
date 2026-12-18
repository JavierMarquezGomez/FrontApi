$(document).ready(function() {
  var rol = Cookies.get("rolContingency");
  if (rol === "Admin") {
    $("#siteNavbar ul")
      .empty()
      .append(
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="tiemposadmin.html">' +
        '<i class="fa fa-address-book-o"></i>' +
        "<span>Asignar Home</span>" +
        "</a>" +
        "</li>" +
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="tiemposusuario.html">' +
        '<i class="fa fa-calendar"></i>' +
        "<span>Checar</span>" +
        "</a>" +
        "</li>"
      );
  }else{
    $("#siteNavbar ul")
      .empty()
      .append(
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="tiemposusuario.html">' +
        '<i class="fa fa-calendar"></i>' +
        "<span>Checar</span>" +
        "</a>" +
        "</li>"
      );
  }
});
