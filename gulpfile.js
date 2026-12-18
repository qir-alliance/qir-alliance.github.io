var gulp = require('gulp');
const { rm } = require('node:fs/promises');
const path = require('node:path');
var cleanCSS = require('gulp-clean-css');
var sass = require('gulp-dart-sass');
var browserSync = require('browser-sync').create();
var rename = require('gulp-rename');
const purgecss = require('gulp-purgecss');
var htmlreplace = require('gulp-html-replace');
gulp.task('dist-assets', gulp.parallel(
    function copyImages() {
        return gulp.src('./src/img/**.*', { encoding: false })
            .pipe(gulp.dest('./dev/img'));
    },
    function copyBootstrapScripts() {
        return gulp.src('./node_modules/bootstrap/dist/js/**.*', { encoding: false })
            .pipe(gulp.dest('./dev/js'));
    }
));

gulp.task('prod-copy', function () {
    return gulp.src('./dev/**/**.*', { encoding: false })
        .pipe(gulp.dest('./public/'));
});

gulp.task('minify-css', () => {
  return gulp
    .src('dev/css/*.css')
    .pipe(cleanCSS({
      compatibility: 'ie8'
    }))
    .pipe( rename( { suffix: '.min' } ) )
    .pipe(gulp.dest('dev/css'))
    .pipe(browserSync.stream());
});

// Purging unused CSS
gulp.task('purgecss', () => {
    return gulp.src('public/css/theme.min.css')
        .pipe(purgecss({
            content: ['public/**/*.html'],
            safelist: ['collapsed', 'collapse', 'active', 'show', 'collapsing' ]
        }))
        .pipe(gulp.dest('public/css'))
})

gulp.task('clean-public', () => rm(path.join(__dirname, 'public'), { recursive: true, force: true }));
gulp.task('clean-dev', () => rm(path.join(__dirname, 'dev'), { recursive: true, force: true }));
gulp.task('clean', () => rm(path.join(__dirname, 'dev', 'scss'), { recursive: true, force: true }));

gulp.task('browser-sync', function(done) {
    browserSync.init({
        server: {
            baseDir: "./dev"
        }
    });
gulp.watch("dev/**/*.*").on('change', browserSync.reload);
});

// Compile sass to css
gulp.task('sass', function () {
  return gulp.src('src/scss/theme.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(gulp.dest('dev/css'))
});

gulp.task('inject-min-css', function(done) {
  gulp.src('./public/**/*.html')
    .pipe(htmlreplace({
        'css': '/css/theme.min.css'
    }))
    .pipe(gulp.dest('./public'));
         done();
});
