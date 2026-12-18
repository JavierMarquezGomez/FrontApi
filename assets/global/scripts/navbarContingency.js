$(document).ready(function() {
  var rol = Cookies.get("rolContingency");
  if (rol === "Admin") {
    $("#siteNavbar ul")
      .empty()
      .append(
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="contingencyadmin.html">' +
        '<i class="fa fa-usd"></i>' +
        "<span>Asignar Home</span>" +
        "</a>" +
        "</li>" +
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="contingencyusuario.html">' +
        '<i class="fa fa-usd"></i>' +
        "<span>Registrar Check</span>" +
        "</a>" +
        "</li>"
      );
  }else{
    $("#siteNavbar ul")
      .empty()
      .append(
        '<li aria-haspopup="true" class="menu-dropdown classic-menu-dropdown ">' +
        '<a href="contingencyusuario.html">' +
        '<i class="fa fa-usd"></i>' +
        "<span>Registrar Check</span>" +
        "</a>" +
        "</li>"
      );
  }
});
