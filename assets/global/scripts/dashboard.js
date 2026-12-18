google.load('visualization', '1.0', {'packages':['corechart']});
let empresa, sucursal;

var rol = Cookies.get('rolAppGsi');

if(!rol || (rol !== 'Gerente' && rol !== 'Supervisor' && rol !== 'Administrador'))
{
    alert(rol);
}else{
    if(rol == 'Gerente'){
        empresa = Cookies.get('empresaAppGsi');
    }
    if(rol == 'Supervisor'){
        empresa = Cookies.get('empresaAppGsi');
        sucursal = Cookies.get('sucursalAppGsi');    
    }

    $.blockUI({ message: '<h1>Calculando....</h1>',
                css: blockUiCssOptions
            });
    google.setOnLoadCallback(drawCharts);

    function drawCharts(){
        getUsuarios(function(total){
            getPrenominas(function(result){
                var aceptadas = 0;
                var inconformes = 0;
                var corregidas = 0;
                var negadas = 0;
                for(var i = 0; i < result.Result.length ; i++){
                    if(result.Result[i].Estatus == 1)
                    aceptadas++;
                    if(result.Result[i].Estatus == 2){
                    inconformes++;
                    }
                    if(result.Result[i].Estatus == 3){
                    corregidas++;
                    }
                    if(result.Result[i].Estatus == 4){
                    negadas++;
                    }
                }
                drawDashStatAvance(total,aceptadas,inconformes,corregidas,negadas);
                drawChartTotales(total,aceptadas,inconformes,corregidas,negadas);
                drawChartStatusPrenomina(aceptadas,inconformes,corregidas,negadas);
            });
        });
    $.unblockUI();
    };//END drawCharts


    function drawChartTotales(total,aceptadas,inconformes,corregidas,negadas){
        var data = new google.visualization.DataTable();
        data.addColumn('string','Usuarios');            
        data.addColumn('number','Estatus');
        
        data.addRow(['Aceptadas', aceptadas]);
        data.addRow(['Inconformes', (inconformes+corregidas+negadas)]);
        data.addRow(['Faltan', (total-aceptadas-inconformes)]);
        //var view = new google.visualization.DataView(data);
        var options = {
            title: 'Estado de la Prenomina Actual',
            legend: {position: 'none'},
            height: 500,
            is3D: true,
            animation:{
                startup: true,
                duration: 800,
                easing: 'out'
            },
            colors:['#66A841','#F3C200','#D91E18']
        };
        var chart = new google.visualization.PieChart(document.getElementById('prenomina'));
        chart.draw(data,options);
        $('#prenomina').show(250);
    }

    function drawChartStatusPrenomina(aceptadas,inconformes,corregidas,negadas){
        var data = new google.visualization.DataTable();
        data.addColumn('string','Usuarios');            
        data.addColumn('number','Estatus');
        data.addRows([
            ['Aceptadas', aceptadas],
            ['Inconformes', inconformes],
            ['Corregidas', corregidas],
            ['Negadas', negadas]
        ]);
        var options = {
            title: 'Estado de las prenominas enviadas',
            legend: {position: 'none'},
            height: 500,
            is3D: true,
            animation:{
                startup: true,
                duration: 800,
                easing: 'out'
            },
            colors:['#66A841','#F3C200','#3598DC','#D91E18']
        };
        var chart = new google.visualization.PieChart(document.getElementById('enviadas'));
        chart.draw(data,options);  
        $('#enviadas').show(300);
    }

    function drawDashStatAvance(total,aceptadas,inconformes,corregidas,negadas){
        var avance = aceptadas+inconformes+corregidas+negadas;
        var percentage = (avance * 100)/total;
        console.log(percentage);
        console.log(avance);
        $('#dashNumber1').attr('data-counter','counterup');
        $('#dashNumber1').attr('data-value',avance);
        $('#dashNumber1').text(avance);
        $('#dashNumber1').counterUp();
        $('#dashPercent1').css('width',percentage+'%');
        $('#dashPercentLabel1').text(percentage+'%');
    }

    function getUsuarios(callback){ 
        $.ajax({
            url: serverUri +'/v1/user/activos',
            method: 'GET',
            headers: {
            "content-type": "application/json",
            "empresa": empresa,
            "sucursal":sucursal,
            },
            success:callback,
            error:function(xhr,textStatus,err){
                $.unblockUI();
                swal(
                    'Opps..',
                    xhr.status + ' - No se pudo obtener el estado de las prenominas. ' + textStatus + ' ' + err,
                    'error'
                )

            }
        });
    }
    
    function getPrenominas(callback){
        $.ajax({
            url: serverUri + '/v1/solprenomina',
            method: 'GET',
            headers: {
            "content-type": "application/json",
            },
            success:callback,
            error:function(xhr,textStatus,err){
                $.unblockUI();
                
                swal(
                    'Opps..',
                    xhr.status + ' - No se pudo obtener el estado de las prenominas. ' + textStatus + ' ' + err,
                    'error'
                )   
            }
        });
    }
}

