<?php
/**
 * Plugin Name:       C.I. Motrade — Web
 * Description:       Web de C.I. Motrade en inglés (/) y español (/es/): portada, empresa, productos y contacto. Se publica desde Ajustes → Web C.I. Motrade.
 * Version:           __CMW_VERSION__
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            C.I. Motrade
 * License:           Propietaria
 *
 * Las páginas son HTML ya compilado (pages/) y los recursos estáticos (site/)
 * los sirve el servidor directamente. Este archivo solo decide qué página
 * corresponde a cada dirección. No toca el tema, Elementor ni el contenido de
 * WordPress: al desactivar el plugin vuelve la web anterior.
 *
 * Estados (opción cmw_live):
 * - Vista previa (por defecto): solo los administradores conectados ven la web nueva.
 * - Publicada: todos los visitantes. Las direcciones de la web anterior que ya
 *   no existen redirigen a su equivalente o muestran la página 404 nueva.
 */

defined( 'ABSPATH' ) || exit;

define( 'CMW_VERSION', '__CMW_VERSION__' );
define( 'CMW_OPTION', 'cmw_live' );
define( 'CMW_DIR', __DIR__ );

add_action( 'init', 'cmw_route', 0 );
add_action( 'template_redirect', 'cmw_fallback', 0 );
add_filter( 'robots_txt', 'cmw_robots', 99, 2 );
add_filter( 'wp_sitemaps_enabled', 'cmw_sitemaps_enabled', 99 );
add_action( 'admin_menu', 'cmw_admin_menu' );
add_action( 'admin_init', 'cmw_admin_init' );
add_action( 'admin_post_cmw_upload_img', 'cmw_handle_img_upload' );
add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'cmw_action_links' );
add_action( 'add_option_' . CMW_OPTION, 'cmw_purge_cache' );
add_action( 'update_option_' . CMW_OPTION, 'cmw_purge_cache' );
register_activation_hook( __FILE__, 'cmw_purge_cache' );
register_deactivation_hook( __FILE__, 'cmw_purge_cache' );

function cmw_is_live() {
	return (bool) get_option( CMW_OPTION, false );
}

/**
 * Dirección de la web tal como está guardada en WordPress. No se usa home_url():
 * TranslatePress le añade el idioma (/es/) y las rutas en español se leerían mal.
 */
function cmw_home( $path = '/' ) {
	$url = is_ssl() ? set_url_scheme( (string) get_option( 'home' ), 'https' ) : (string) get_option( 'home' );
	return rtrim( $url, '/' ) . '/' . ltrim( $path, '/' );
}

/** ¿Ve esta petición la web nueva? (publicada, o administrador en vista previa) */
function cmw_applies() {
	return cmw_is_live() || current_user_can( 'manage_options' );
}

/** Solo las peticiones normales de páginas que pasan por index.php. */
function cmw_is_front_request() {
	if ( is_admin() || wp_doing_ajax() || wp_doing_cron() ) {
		return false;
	}
	if ( ( defined( 'REST_REQUEST' ) && REST_REQUEST ) || ( defined( 'WP_CLI' ) && WP_CLI ) || ( defined( 'XMLRPC_REQUEST' ) && XMLRPC_REQUEST ) ) {
		return false;
	}
	$script = isset( $_SERVER['SCRIPT_NAME'] ) ? basename( (string) $_SERVER['SCRIPT_NAME'] ) : 'index.php';
	if ( 'index.php' !== $script ) {
		return false; // wp-login.php, wp-signup.php, xmlrpc.php…
	}
	$method = isset( $_SERVER['REQUEST_METHOD'] ) ? strtoupper( (string) $_SERVER['REQUEST_METHOD'] ) : 'GET';
	return 'GET' === $method || 'HEAD' === $method;
}

/** Ruta pedida, sin la subcarpeta de WordPress si la hubiera. null = no es de este sitio. */
function cmw_request_path() {
	$uri  = isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '/';
	$path = (string) wp_parse_url( $uri, PHP_URL_PATH );
	$base = rtrim( (string) wp_parse_url( cmw_home( '/' ), PHP_URL_PATH ), '/' );
	if ( '' !== $base ) {
		if ( $path !== $base && 0 !== strpos( $path, $base . '/' ) ) {
			return null;
		}
		$path = (string) substr( $path, strlen( $base ) );
	}
	return '' === $path ? '/' : $path;
}

/** Decide si la petición es de la web nueva y, si lo es, la sirve y termina. */
function cmw_route() {
	if ( ! cmw_is_front_request() || ! cmw_applies() ) {
		return;
	}
	$path = cmw_request_path();
	if ( null === $path ) {
		return;
	}

	// www.cimotrade.com → cimotrade.com (misma ruta y parámetros).
	$host = isset( $_SERVER['HTTP_HOST'] ) ? strtolower( (string) $_SERVER['HTTP_HOST'] ) : '';
	$home = strtolower( (string) wp_parse_url( cmw_home( '/' ), PHP_URL_HOST ) );
	if ( '' !== $home && 'www.' . $home === $host ) {
		$uri = isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '/';
		cmw_clean_buffers();
		header( 'X-LiteSpeed-Cache-Control: no-cache' );
		wp_redirect( 'https://' . $home . $uri, 301, 'C.I. Motrade' );
		exit;
	}

	// Portada (sin parámetros propios de WordPress: búsquedas, vistas previas…).
	if ( '/' === $path ) {
		if ( cmw_is_plain_request() ) {
			cmw_send( CMW_DIR . '/pages/index.html', 'text/html; charset=UTF-8', 200 );
		}
		return;
	}

	if ( '/sitemap.xml' === $path ) {
		cmw_send( CMW_DIR . '/pages/sitemap.xml', 'application/xml; charset=UTF-8', 200 );
	}

	// Direcciones de la web anterior que ya no existen.
	$to = cmw_redirect_target( $path );
	if ( null !== $to ) {
		cmw_redirect( $to, 301, false );
	}

	// Páginas de la web nueva: /slug/ o /slug/sub/.
	if ( ! preg_match( '#^(/[a-z0-9][a-z0-9-]*)+/?$#', $path ) ) {
		return; // wp-content, archivos, etc.: siguen siendo de WordPress o del servidor.
	}
	$dir = CMW_DIR . '/pages' . rtrim( $path, '/' );
	if ( ! is_file( $dir . '/index.html' ) ) {
		return; // Lo resuelve WordPress; si no es nada, cmw_fallback() muestra el 404 nuevo.
	}
	if ( '/' !== substr( $path, -1 ) ) {
		cmw_redirect( $path . '/', 301, true );
	}
	cmw_send( $dir . '/index.html', 'text/html; charset=UTF-8', 200 );
}

/**
 * Publicada, cualquier otra dirección pública de la web anterior (entradas,
 * archivos, adjuntos, búsquedas) muestra el 404 de la web nueva. Los usuarios
 * conectados siguen viendo WordPress para poder editar y previsualizar.
 */
function cmw_fallback() {
	if ( ! cmw_is_live() || is_user_logged_in() || ! cmw_is_front_request() ) {
		return;
	}
	if ( is_robots() || is_favicon() || is_preview() || is_customize_preview() ) {
		return;
	}
	cmw_not_found();
}

/** Destino de una dirección antigua (redirects.json, generado desde vercel.json). */
function cmw_redirect_target( $path ) {
	static $map = null;
	if ( null === $map ) {
		$json = @file_get_contents( CMW_DIR . '/pages/redirects.json' ); // phpcs:ignore
		$map  = $json ? json_decode( $json, true ) : array();
		if ( ! is_array( $map ) ) {
			$map = array();
		}
	}
	$key = '/' === $path ? '/' : rtrim( $path, '/' );
	if ( isset( $map['exact'][ $key ] ) ) {
		return $map['exact'][ $key ];
	}
	if ( ! empty( $map['prefix'] ) ) {
		foreach ( $map['prefix'] as $prefix => $to ) {
			if ( $key === $prefix || 0 === strpos( $key, $prefix . '/' ) ) {
				return $to;
			}
		}
	}
	return null;
}

/** Sin parámetros de WordPress (búsquedas, vistas previas, IDs…). */
function cmw_is_plain_request() {
	$wp_keys = array( 's', 'p', 'page_id', 'preview', 'preview_id', 'preview_nonce', 'attachment_id', 'cat', 'tag', 'author', 'feed', 'm', 'post_type', 'name', 'pagename', 'rest_route', 'sitemap', 'sitemap-subtype', 'sitemap-stylesheet', 'elementor-preview', 'elementor_library', 'customize_changeset_uuid', 'customize_theme', 'doing_wp_cron', 'litespeed_action' );
	foreach ( $wp_keys as $key ) {
		if ( isset( $_GET[ $key ] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			return false;
		}
	}
	return true;
}

function cmw_clean_buffers() {
	while ( ob_get_level() > 0 ) {
		ob_end_clean();
	}
}

/** $to puede llevar #ancla. $keep_query: conservar ?utm=… de la petición. */
function cmw_redirect( $to, $status, $keep_query ) {
	$query = isset( $_SERVER['QUERY_STRING'] ) ? (string) $_SERVER['QUERY_STRING'] : '';
	$hash  = '';
	if ( false !== strpos( $to, '#' ) ) {
		list( $to, $hash ) = explode( '#', $to, 2 );
		$hash = '#' . $hash;
	}
	$url = cmw_home( $to ) . ( $keep_query && '' !== $query ? '?' . $query : '' ) . $hash;
	cmw_clean_buffers();
	cmw_drop_cookies();
	header( 'X-LiteSpeed-Cache-Control: no-cache' );
	wp_redirect( $url, $status, 'C.I. Motrade' );
	exit;
}

/** La web no usa cookies: a los visitantes sin sesión no se les envía ninguna. */
function cmw_drop_cookies() {
	if ( ! is_user_logged_in() ) {
		header_remove( 'Set-Cookie' );
	}
}

function cmw_not_found() {
	cmw_send( CMW_DIR . '/pages/404.html', 'text/html; charset=UTF-8', 404 );
}

/** Envía un archivo de pages/ con las cabeceras de la web y termina. */
function cmw_send( $file, $type, $status ) {
	cmw_clean_buffers();
	cmw_drop_cookies();
	$cacheable = ( 200 === $status ) && cmw_is_live() && ! is_user_logged_in();
	status_header( $status );
	header( 'Content-Type: ' . $type );
	header( 'X-Content-Type-Options: nosniff' );
	header( 'Referrer-Policy: strict-origin-when-cross-origin' );
	header( 'X-Frame-Options: DENY' );
	header( 'Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()' );
	header( 'Cross-Origin-Opener-Policy: same-origin' );
	// El resto de la política (scripts, imágenes, conexiones) va en el <meta> de cada página.
	header( "Content-Security-Policy: frame-ancestors 'none'; base-uri 'self'; object-src 'none'" );
	if ( is_ssl() ) {
		header( 'Strict-Transport-Security: max-age=31536000' );
	}
	if ( $cacheable ) {
		header( 'Cache-Control: public, max-age=0, must-revalidate' );
		header( 'X-LiteSpeed-Cache-Control: public,max-age=604800' );
		header( 'X-LiteSpeed-Tag: ' . cmw_lscache_tags() );
	} else {
		nocache_headers();
		header( 'X-LiteSpeed-Cache-Control: no-cache' );
	}
	header( 'Content-Length: ' . filesize( $file ) );
	$method = isset( $_SERVER['REQUEST_METHOD'] ) ? strtoupper( (string) $_SERVER['REQUEST_METHOD'] ) : 'GET';
	if ( 'HEAD' !== $method ) {
		readfile( $file ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	}
	exit;
}

function cmw_robots( $output, $is_public ) {
	if ( ! cmw_is_live() || ! $is_public ) {
		return $output;
	}
	return rtrim( $output ) . "\nSitemap: " . cmw_home( '/sitemap.xml' ) . "\n";
}

/** Publicada, el mapa del sitio es el de la web nueva (/sitemap.xml), no el de WordPress. */
function cmw_sitemaps_enabled( $enabled ) {
	return cmw_is_live() ? false : $enabled;
}

/*
 * Imágenes. Van en wp-content/uploads/ci-motrade-web/img/ (no dentro del
 * plugin): así sobreviven al actualizar el plugin y el ZIP del plugin es
 * pequeño. Se suben por partes desde Ajustes → Web C.I. Motrade.
 */

function cmw_img_dir() {
	$up = wp_upload_dir( null, false );
	return trailingslashit( $up['basedir'] ) . 'ci-motrade-web/img';
}

/** Imágenes que la web espera (pages/img-manifest.json: nombre → md5). */
function cmw_img_manifest() {
	$json = @file_get_contents( CMW_DIR . '/pages/img-manifest.json' ); // phpcs:ignore
	$map  = $json ? json_decode( $json, true ) : array();
	return is_array( $map ) ? $map : array();
}

/** Nombres de las imágenes que faltan o no coinciden con esta versión. */
function cmw_img_pending() {
	$dir     = cmw_img_dir();
	$pending = array();
	foreach ( cmw_img_manifest() as $name => $md5 ) {
		$file = $dir . '/' . $name;
		if ( ! is_file( $file ) || md5_file( $file ) !== $md5 ) {
			$pending[] = $name;
		}
	}
	return $pending;
}

function cmw_handle_img_upload() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Sin permiso.' );
	}
	check_admin_referer( 'cmw_upload_img' );
	$back = admin_url( 'options-general.php?page=ci-motrade-web' );
	$tmp  = isset( $_FILES['cmw_zip']['tmp_name'] ) ? (string) $_FILES['cmw_zip']['tmp_name'] : '';
	if ( '' === $tmp || ! is_uploaded_file( $tmp ) ) {
		wp_safe_redirect( add_query_arg( 'cmw_msg', 'nofile', $back ) );
		exit;
	}
	if ( ! class_exists( 'ZipArchive' ) ) {
		wp_safe_redirect( add_query_arg( 'cmw_msg', 'nozip', $back ) );
		exit;
	}
	$zip = new ZipArchive();
	if ( true !== $zip->open( $tmp ) ) {
		wp_safe_redirect( add_query_arg( 'cmw_msg', 'badzip', $back ) );
		exit;
	}
	$dir = cmw_img_dir();
	wp_mkdir_p( $dir );
	cmw_img_htaccess( dirname( $dir ) );
	$manifest = cmw_img_manifest();
	$n        = 0;
	for ( $i = 0; $i < $zip->numFiles; $i++ ) {
		$name = (string) $zip->getNameIndex( $i );
		// Solo imágenes planas dentro de img/: nada de subcarpetas, «..» ni otros tipos.
		if ( ! preg_match( '#^img/([a-z0-9][a-z0-9._-]*\.(?:avif|webp|jpe?g|png))$#i', $name, $m ) || false !== strpos( $name, '..' ) ) {
			continue;
		}
		// Y solo las que la web espera, con su huella exacta (ningún otro archivo entra al servidor).
		if ( ! isset( $manifest[ $m[1] ] ) ) {
			continue;
		}
		$stat = $zip->statIndex( $i );
		if ( ! $stat || $stat['size'] > 15 * 1024 * 1024 ) {
			continue;
		}
		$data = $zip->getFromIndex( $i );
		if ( false === $data || md5( $data ) !== $manifest[ $m[1] ] ) {
			continue;
		}
		if ( false !== file_put_contents( $dir . '/' . $m[1], $data ) ) { // phpcs:ignore
			$n++;
		}
	}
	$zip->close();
	cmw_purge_cache();
	wp_safe_redirect( add_query_arg( array( 'cmw_msg' => 'ok', 'cmw_n' => $n ), $back ) );
	exit;
}

/**
 * Tipos, caché y seguridad de la carpeta de imágenes (Apache/LiteSpeed): sin
 * listado de archivos, sin ejecutar scripts y solo se sirven imágenes.
 * Se reescribe si cambia (así una versión nueva del plugin actualiza las reglas).
 */
function cmw_img_htaccess( $dir ) {
	$rules = "# C.I. Motrade — imágenes de la web. Solo imágenes; nada se ejecuta aquí.\n"
		. "Options -Indexes\n"
		. "<IfModule mod_authz_core.c>\n  <FilesMatch \"\\.(?i:php[0-9]?|phtml|phar|pl|py|cgi|sh|shtml|htm|html|svg|js)$\">\n    Require all denied\n  </FilesMatch>\n</IfModule>\n"
		. "<IfModule mod_mime.c>\n  AddType image/avif .avif\n  AddType image/webp .webp\n</IfModule>\n"
		. "<IfModule mod_headers.c>\n  Header set X-Content-Type-Options \"nosniff\"\n  <FilesMatch \"\\.(avif|webp|jpe?g|png)$\">\n    Header set Cache-Control \"public, max-age=2592000\"\n  </FilesMatch>\n</IfModule>\n";
	$file = $dir . '/.htaccess';
	if ( ! is_file( $file ) || file_get_contents( $file ) !== $rules ) { // phpcs:ignore
		file_put_contents( $file, $rules ); // phpcs:ignore
	}
	foreach ( array( $dir, $dir . '/img' ) as $d ) {
		if ( is_dir( $d ) && ! is_file( $d . '/index.php' ) ) {
			file_put_contents( $d . '/index.php', "<?php\n// Silence is golden.\n" ); // phpcs:ignore
		}
	}
}

/**
 * Etiquetas de caché de las páginas de la web. El «Purgar todo» de LiteSpeed
 * Cache purga la etiqueta «{prefijo}_» que pone a cada página que cachea; las
 * páginas de este plugin no pasan por LiteSpeed Cache, así que se les pone a
 * mano (si no, «Purgar todo» no las borra y siguen en caché hasta 7 días).
 */
function cmw_lscache_tags() {
	$tags = array( 'cmw' );
	if ( defined( 'LSWCP_TAG_PREFIX' ) ) {
		$prefix = LSWCP_TAG_PREFIX . ( is_multisite() ? get_current_blog_id() : '' ) . '_';
		$tags[] = $prefix;
		$tags[] = $prefix . 'cmw';
	}
	return implode( ',', $tags );
}

/**
 * Vacía la caché de LiteSpeed al publicar, ocultar o actualizar, a través de
 * LiteSpeed Cache (si se envía una cabecera X-LiteSpeed-Purge propia,
 * LiteSpeed Cache la reemplaza con la suya).
 */
function cmw_purge_cache() {
	do_action( 'litespeed_purge_all' );
	do_action( 'litespeed_purge', 'cmw' );
}

function cmw_admin_init() {
	register_setting(
		'cmw',
		CMW_OPTION,
		array(
			'type'              => 'boolean',
			'default'           => false,
			'sanitize_callback' => 'cmw_sanitize_bool',
		)
	);
	if ( get_option( 'cmw_version' ) !== CMW_VERSION ) {
		update_option( 'cmw_version', CMW_VERSION, false );
		// Reglas de seguridad de la carpeta de imágenes al día con esta versión.
		if ( is_dir( cmw_img_dir() ) ) {
			cmw_img_htaccess( dirname( cmw_img_dir() ) );
		}
		cmw_purge_cache();
	}
}

function cmw_sanitize_bool( $value ) {
	return ! empty( $value );
}

function cmw_admin_menu() {
	add_options_page( 'Web C.I. Motrade', 'Web C.I. Motrade', 'manage_options', 'ci-motrade-web', 'cmw_settings_page' );
}

function cmw_action_links( $links ) {
	array_unshift( $links, '<a href="' . esc_url( admin_url( 'options-general.php?page=ci-motrade-web' ) ) . '">Ajustes</a>' );
	return $links;
}

function cmw_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$live    = cmw_is_live();
	$total   = count( cmw_img_manifest() );
	$pending = cmw_img_pending();
	$msg     = isset( $_GET['cmw_msg'] ) ? sanitize_key( $_GET['cmw_msg'] ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	$msgs    = array(
		'ok'     => 'Paquete subido: ' . ( isset( $_GET['cmw_n'] ) ? absint( $_GET['cmw_n'] ) : 0 ) . ' imágenes guardadas.', // phpcs:ignore
		'nofile' => 'No llegó ningún archivo. Elija el ZIP de imágenes e inténtelo de nuevo.',
		'nozip'  => 'El servidor no tiene la extensión ZipArchive de PHP.',
		'badzip' => 'El archivo no es un ZIP válido.',
	);
	?>
	<div class="wrap">
		<h1>Web C.I. Motrade</h1>
		<?php if ( isset( $msgs[ $msg ] ) ) : ?>
			<div class="notice notice-<?php echo 'ok' === $msg ? 'success' : 'error'; ?>"><p><?php echo esc_html( $msgs[ $msg ] ); ?></p></div>
		<?php endif; ?>
		<p>
			Estado:
			<strong><?php echo $live ? 'publicada para todos los visitantes' : 'vista previa (solo administradores conectados)'; ?></strong>
		</p>
		<p id="cmw-img-status">
			Imágenes:
			<strong><?php echo esc_html( ( $total - count( $pending ) ) . ' de ' . $total ); ?></strong>
			<?php echo $pending ? '— faltan ' . count( $pending ) . '. Suba los paquetes de imágenes.' : '— completas.'; ?>
		</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" enctype="multipart/form-data">
			<input type="hidden" name="action" value="cmw_upload_img" />
			<?php wp_nonce_field( 'cmw_upload_img' ); ?>
			<label>Paquete de imágenes (ZIP): <input type="file" name="cmw_zip" id="cmw-zip" accept=".zip,application/zip" /></label>
			<?php submit_button( 'Subir imágenes', 'secondary', 'cmw-upload', false ); ?>
		</form>
		<hr />
		<p>
			<a href="<?php echo esc_url( cmw_home( '/' ) ); ?>" target="_blank" rel="noopener">Ver la web</a>
		</p>
		<form method="post" action="options.php">
			<?php settings_fields( 'cmw' ); ?>
			<label>
				<input type="checkbox" name="<?php echo esc_attr( CMW_OPTION ); ?>" value="1" <?php checked( $live ); ?> />
				Publicar la web nueva para todos los visitantes
			</label>
			<?php submit_button( 'Guardar' ); ?>
		</form>
		<p class="description">
			Versión <?php echo esc_html( CMW_VERSION ); ?>. El escritorio de WordPress, los usuarios y el correo no cambian.
			Al desactivar el plugin vuelve la web anterior.
		</p>
	</div>
	<?php
}
