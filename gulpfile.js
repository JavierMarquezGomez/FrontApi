var gulp = require('gulp');
var merge = require('merge-stream');

gulp.task('scripts', function() {
    var destination = 'assets/global/plugins';
    var bootstrap = 
        gulp.src('bower_components/bootstrap/dist/js/bootstrap.min.js')
            .pipe(gulp.dest(destination));
    var jquery = 
        gulp.src('bower_components/jquery/dist/jquery.min.js')
            .pipe(gulp.dest(destination));
    var blockUi =
        gulp.src('bower_components/blockUI/jquery.blockUI.js')
            .pipe(gulp.dest(destination));
    var bootstrapToogle =
        gulp.src('bower_components/bootstrap-toggle/js/bootstrap-toggle.min.js')
            .pipe(gulp.dest(destination));
    var counterUp =
        gulp.src('bower_components/jquery.counterup/jquery.counterup.min.js')
            .pipe(gulp.dest(destination));
    var waypoints =
        gulp.src('bower_components/waypoints/lib/jquery.waypoints.min.js')
            .pipe(gulp.dest(destination));
    var datatables =
        gulp.src('bower_components/datatables.net/js/jquery.dataTables.min.js')
            .pipe(gulp.dest(destination+'/datatables'));
    var datatablesDtImages = 
        gulp.src('bower_components/datatables.net-dt/images/*')
            .pipe(gulp.dest(destination+'/datatables/images'));
    var slimscroll =
        gulp.src('bower_components/jquery-slimscroll/jquery.slimscroll.min.js')
            .pipe(gulp.dest(destination));
    var jscookie =
        gulp.src('bower_components/js-cookie/src/js.cookie.js')
            .pipe(gulp.dest(destination));
    var sweetalert =
        gulp.src('bower_components/sweetalert2/dist/sweetalert2.min.js')
            .pipe(gulp.dest(destination));
    var toastr =
        gulp.src('bower_components/toastr/toastr.min.js')
            .pipe(gulp.dest(destination));
    var select =
        gulp.src('bower_components/jquery-nice-select/js/jquery.nice-select.min.js')
            .pipe(gulp.dest(destination));
    var xlsx =
        gulp.src('bower_components/xlsx/dist/xlsx.core.min.js')
            .pipe(gulp.dest(destination));

  return merge(bootstrap,jquery,blockUi,bootstrapToogle,counterUp,waypoints,datatables,datatablesDtImages,slimscroll,jscookie,sweetalert,toastr,select,xlsx);
}); 

gulp.task('css', function() {
    var animate = 
        gulp.src('bower_components/animate.css/animate.css')
            .pipe(gulp.dest('assets/global/css'));
    var bootstrap = 
        gulp.src('bower_components/bootstrap/dist/css/bootstrap.min.css')
            .pipe(gulp.dest('assets/global/css/bootstrap'));
    var bootstrapFonts =
        gulp.src('bower_components/bootstrap/dist/fonts/*')
            .pipe(gulp.dest('assets/global/css/bootstrap'));
    var bootstrapToogle = 
        gulp.src('bower_components/bootstrap-toggle/css/bootstrap-toggle.css')
            .pipe(gulp.dest('assets/global/css'));
    var datatablesDt = 
        gulp.src('bower_components/datatables.net-dt/css/jquery.dataTables.min.css')
            .pipe(gulp.dest('assets/global/css/dataTables/css'));
    var fa =
        gulp.src('bower_components/font-awesome/css/font-awesome.min.css')
            .pipe(gulp.dest('assets/global/css/font-awesome/css'));
    var faFonts =
        gulp.src('bower_components/font-awesome/fonts/*')
            .pipe(gulp.dest('assets/global/css/font-awesome/fonts'));
    var icons =
        gulp.src('bower_components/simple-line-icons/css/simple-line-icons.css')
            .pipe(gulp.dest('assets/global/css/simple-line-icons/css'));
    var iconsFonts =
        gulp.src('bower_components/simple-line-icons/fonts/*')
            .pipe(gulp.dest('assets/global/css/simple-line-icons/fonts'));
    var sweet =
        gulp.src('bower_components/sweetalert2/dist/sweetalert2.min.css')
            .pipe(gulp.dest('assets/global/css'));
    var toastr =
        gulp.src('bower_components/toastr/toastr.min.css')
            .pipe(gulp.dest('assets/global/css'));
    var select =
        gulp.src('bower_components/jquery-nice-select/css/*')
            .pipe(gulp.dest('assets/global/css/jquery-nice-select'));

    return merge(animate,bootstrap,bootstrapFonts,bootstrapToogle,datatablesDt,datatablesDtImages,fa,faFonts,icons,iconsFonts,sweet,toastr);
});