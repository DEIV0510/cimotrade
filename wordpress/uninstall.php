<?php
// Al borrar el plugin se conserva «cmw_live» (publicada o no): en este sitio
// WordPress no puede «reemplazar» un plugin subido, así que para actualizarlo
// se borra y se sube de nuevo, y la web debe seguir publicada al reactivarlo.
// Las imágenes de wp-content/uploads/ci-motrade-web/ también se conservan.
defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

delete_option( 'cmw_version' );
