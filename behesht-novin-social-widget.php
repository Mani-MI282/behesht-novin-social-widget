<?php
/**
 * Plugin Name: بهشت نوین - دکمه‌های شناور ارتباطی
 * Description: ابزارک شناور شبکه‌های اجتماعی و تماس (واتساپ، اینستاگرام، تلگرام، بله، تلفن و ...) با پنل چندمرحله‌ای، استایل، موقعیت پیکسلی و کنترل نمایش در موبایل/دسکتاپ.
 * Version: 1.0.0
 * Author: Behesht Novin
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: bnsw
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }

final class BNSW {
	const OPT = 'bnsw_settings';

	static function init() {
		add_action( 'admin_menu', [ __CLASS__, 'menu' ] );
		add_action( 'admin_enqueue_scripts', [ __CLASS__, 'admin_assets' ] );
		add_action( 'admin_post_bnsw_save', [ __CLASS__, 'save' ] );
		add_action( 'wp_enqueue_scripts', [ __CLASS__, 'front_assets' ] );
	}

	/* ---------- Channel definitions ---------- */
	static function defs() {
		return [
			'phone'     => [ 'label' => 'تلفن',       'color' => '#2EB872', 'ph' => '09121234567', 'hint' => 'شماره موبایل یا ثابت (می‌توانید با +98 هم بنویسید).' ],
			'whatsapp'  => [ 'label' => 'واتساپ',     'color' => '#25D366', 'ph' => '09121234567', 'hint' => 'شماره واتساپ یا لینک کامل wa.me', 'msg' => true ],
			'instagram' => [ 'label' => 'اینستاگرام', 'color' => '#E1306C', 'ph' => 'beheshtenovin', 'hint' => 'آیدی پیج (بدون @) یا لینک کامل.' ],
			'telegram'  => [ 'label' => 'تلگرام',     'color' => '#229ED9', 'ph' => 'beheshtenovin', 'hint' => 'آیدی تلگرام (بدون @) یا لینک کامل.' ],
			'bale'      => [ 'label' => 'بله',        'color' => '#2FB4A0', 'ph' => 'beheshtenovin', 'hint' => 'آیدی بله یا لینک کامل ble.ir' ],
			'eitaa'     => [ 'label' => 'ایتا',       'color' => '#F2711C', 'ph' => 'beheshtenovin', 'hint' => 'آیدی ایتا یا لینک کامل.' ],
			'rubika'    => [ 'label' => 'روبیکا',     'color' => '#E3326B', 'ph' => 'beheshtenovin', 'hint' => 'آیدی روبیکا یا لینک کامل.' ],
			'gap'       => [ 'label' => 'گپ',         'color' => '#00A0DC', 'ph' => 'beheshtenovin', 'hint' => 'آیدی گپ یا لینک کامل.' ],
			'aparat'    => [ 'label' => 'آپارات',     'color' => '#ED145B', 'ph' => 'beheshtenovin', 'hint' => 'نام کاربری آپارات یا لینک کامل.' ],
			'youtube'   => [ 'label' => 'یوتیوب',     'color' => '#FF0000', 'ph' => 'beheshtenovin', 'hint' => 'هندل کانال (بدون @) یا لینک کامل.' ],
			'linkedin'  => [ 'label' => 'لینکدین',    'color' => '#0A66C2', 'ph' => 'beheshtenovin', 'hint' => 'آیدی پروفایل یا لینک کامل.' ],
			'x'         => [ 'label' => 'ایکس (توییتر)', 'color' => '#111111', 'ph' => 'beheshtenovin', 'hint' => 'آیدی (بدون @) یا لینک کامل.' ],
			'email'     => [ 'label' => 'ایمیل',      'color' => '#6B7280', 'ph' => 'info@beheshtenovin.com', 'hint' => 'آدرس ایمیل.' ],
			'sms'       => [ 'label' => 'پیامک',      'color' => '#3B82F6', 'ph' => '09121234567', 'hint' => 'شماره‌ای که پیامک به آن ارسال می‌شود.' ],
			'location'  => [ 'label' => 'آدرس روی نقشه', 'color' => '#34A853', 'ph' => 'https://maps.app.goo.gl/...', 'hint' => 'لینک نقشه (گوگل‌مپ، نشان، بلد و ...).' ],
			'link'      => [ 'label' => 'لینک دلخواه', 'color' => '#C7090A', 'ph' => 'https://beheshtenovin.com/contact', 'hint' => 'هر لینک دلخواه (می‌توانید چندتا اضافه کنید).' ],
		];
	}

	static function defaults() {
		$ch = [];
		foreach ( [ 'phone', 'whatsapp', 'instagram', 'telegram', 'bale' ] as $t ) {
			$ch[] = [ 'id' => $t, 'type' => $t, 'enabled' => 1, 'value' => '', 'label' => '', 'color' => '', 'icon' => '', 'msg' => '' ];
		}
		return [
			'enabled'  => 1,
			'channels' => $ch,
			'style'    => [
				'main_icon' => 'chat', 'main_icon_url' => '', 'main_color' => '#C7090A', 'shape' => 'circle',
				'size' => 58, 'item_size' => 48, 'gap' => 10, 'labels' => 'hover', 'label_bg' => '#ffffff', 'label_color' => '#222222',
				'pulse' => 1, 'open_on' => 'click', 'start_open' => 0, 'aria' => 'ارتباط با ما',
			],
			'position' => [ 'side' => 'right', 'vertical' => 'bottom', 'x' => 20, 'y' => 20, 'mx' => 14, 'my' => 14 ],
			'display'  => [ 'device' => 'all', 'breakpoint' => 768, 'z_index' => 99999, 'delay' => 0, 'hide_pages' => '' ],
			'tip'      => [ 'text' => 'سلام! برای ارتباط با ما کلیک کنید', 'delay' => 5 ],
			'custom_css' => '',
		];
	}

	static function get() {
		$s = get_option( self::OPT );
		$d = self::defaults();
		if ( ! is_array( $s ) ) { return $d; }
		foreach ( [ 'style', 'position', 'display', 'tip' ] as $k ) {
			$s[ $k ] = array_merge( $d[ $k ], isset( $s[ $k ] ) && is_array( $s[ $k ] ) ? $s[ $k ] : [] );
		}
		if ( ! isset( $s['channels'] ) || ! is_array( $s['channels'] ) ) { $s['channels'] = $d['channels']; }
		$s['enabled']    = isset( $s['enabled'] ) ? (int) $s['enabled'] : 1;
		$s['custom_css'] = isset( $s['custom_css'] ) ? (string) $s['custom_css'] : '';
		return $s;
	}

	/* ---------- Sanitizing ---------- */
	static function pick( $v, $allowed, $def ) { return in_array( $v, $allowed, true ) ? $v : $def; }
	static function color( $v, $def ) { $c = sanitize_hex_color( (string) $v ); return $c ? $c : $def; }
	static function num( $v, $min, $max, $def ) { if ( ! is_numeric( $v ) ) { return $def; } return max( $min, min( $max, (int) $v ) ); }

	static function sanitize( $in ) {
		$d = self::defaults();
		if ( ! is_array( $in ) ) { return $d; }
		$o = $d;
		$o['enabled'] = empty( $in['enabled'] ) ? 0 : 1;

		$s  = isset( $in['style'] ) && is_array( $in['style'] ) ? $in['style'] : [];
		$ds = $d['style'];
		$o['style'] = [
			'main_icon'     => self::pick( $s['main_icon'] ?? '', [ 'chat', 'dots', 'phone', 'headset', 'plus', 'custom' ], $ds['main_icon'] ),
			'main_icon_url' => esc_url_raw( $s['main_icon_url'] ?? '' ),
			'main_color'    => self::color( $s['main_color'] ?? '', $ds['main_color'] ),
			'shape'         => self::pick( $s['shape'] ?? '', [ 'circle', 'rounded', 'square' ], $ds['shape'] ),
			'size'          => self::num( $s['size'] ?? '', 36, 100, $ds['size'] ),
			'item_size'     => self::num( $s['item_size'] ?? '', 30, 90, $ds['item_size'] ),
			'gap'           => self::num( $s['gap'] ?? '', 0, 40, $ds['gap'] ),
			'labels'        => self::pick( $s['labels'] ?? '', [ 'none', 'hover', 'always' ], $ds['labels'] ),
			'label_bg'      => self::color( $s['label_bg'] ?? '', $ds['label_bg'] ),
			'label_color'   => self::color( $s['label_color'] ?? '', $ds['label_color'] ),
			'pulse'         => empty( $s['pulse'] ) ? 0 : 1,
			'open_on'       => self::pick( $s['open_on'] ?? '', [ 'click', 'hover' ], $ds['open_on'] ),
			'start_open'    => empty( $s['start_open'] ) ? 0 : 1,
			'aria'          => sanitize_text_field( $s['aria'] ?? $ds['aria'] ),
		];

		$p  = isset( $in['position'] ) && is_array( $in['position'] ) ? $in['position'] : [];
		$dp = $d['position'];
		$o['position'] = [
			'side'     => self::pick( $p['side'] ?? '', [ 'right', 'left' ], $dp['side'] ),
			'vertical' => self::pick( $p['vertical'] ?? '', [ 'bottom', 'top' ], $dp['vertical'] ),
			'x'  => self::num( $p['x'] ?? '', 0, 2000, $dp['x'] ),
			'y'  => self::num( $p['y'] ?? '', 0, 3000, $dp['y'] ),
			'mx' => self::num( $p['mx'] ?? '', 0, 2000, $dp['mx'] ),
			'my' => self::num( $p['my'] ?? '', 0, 3000, $dp['my'] ),
		];

		$v  = isset( $in['display'] ) && is_array( $in['display'] ) ? $in['display'] : [];
		$dv = $d['display'];
		$o['display'] = [
			'device'     => self::pick( $v['device'] ?? '', [ 'all', 'desktop', 'mobile' ], $dv['device'] ),
			'breakpoint' => self::num( $v['breakpoint'] ?? '', 320, 1600, $dv['breakpoint'] ),
			'z_index'    => self::num( $v['z_index'] ?? '', 1, 2147483647, $dv['z_index'] ),
			'delay'      => self::num( $v['delay'] ?? '', 0, 120, $dv['delay'] ),
			'hide_pages' => preg_replace( '/[^\d,]/', '', (string) ( $v['hide_pages'] ?? '' ) ),
		];

		$t = isset( $in['tip'] ) && is_array( $in['tip'] ) ? $in['tip'] : [];
		$o['tip'] = [
			'text'  => sanitize_text_field( $t['text'] ?? '' ),
			'delay' => self::num( $t['delay'] ?? '', 0, 120, 5 ),
		];

		$o['custom_css'] = wp_strip_all_tags( (string) ( $in['custom_css'] ?? '' ) );

		$defs = self::defs();
		$o['channels'] = [];
		if ( isset( $in['channels'] ) && is_array( $in['channels'] ) ) {
			foreach ( array_slice( $in['channels'], 0, 30 ) as $c ) {
				if ( ! is_array( $c ) || ! isset( $c['type'], $defs[ $c['type'] ] ) ) { continue; }
				$type = $c['type'];
				$o['channels'][] = [
					'id'      => sanitize_key( $c['id'] ?? $type ),
					'type'    => $type,
					'enabled' => empty( $c['enabled'] ) ? 0 : 1,
					'value'   => sanitize_text_field( $c['value'] ?? '' ),
					'label'   => sanitize_text_field( $c['label'] ?? '' ),
					'color'   => self::color( $c['color'] ?? '', '' ),
					'icon'    => esc_url_raw( $c['icon'] ?? '' ),
					'msg'     => sanitize_text_field( $c['msg'] ?? '' ),
				];
			}
		}
		return $o;
	}

	static function save() {
		if ( ! current_user_can( 'manage_options' ) ) { wp_die( 'دسترسی ندارید.' ); }
		check_admin_referer( 'bnsw_save' );
		if ( ! empty( $_POST['bnsw_reset'] ) ) {
			delete_option( self::OPT );
		} else {
			$raw = isset( $_POST['bnsw_json'] ) ? json_decode( wp_unslash( $_POST['bnsw_json'] ), true ) : [];
			update_option( self::OPT, self::sanitize( $raw ), false );
		}
		wp_safe_redirect( add_query_arg( [ 'page' => 'bnsw', 'updated' => 1 ], admin_url( 'admin.php' ) ) );
		exit;
	}

	/* ---------- Admin ---------- */
	static function menu() {
		add_menu_page( 'دکمه‌های شناور', 'دکمه‌های شناور', 'manage_options', 'bnsw', [ __CLASS__, 'page' ], 'dashicons-share', 58 );
	}

	static function admin_assets( $hook ) {
		if ( 'toplevel_page_bnsw' !== $hook ) { return; }
		wp_enqueue_media();
		$p = plugin_dir_path( __FILE__ ) . 'assets/';
		$u = plugin_dir_url( __FILE__ ) . 'assets/';
		wp_enqueue_style( 'bnsw-widget', $u . 'widget.css', [], filemtime( $p . 'widget.css' ) );
		wp_enqueue_style( 'bnsw-admin', $u . 'admin.css', [ 'bnsw-widget' ], filemtime( $p . 'admin.css' ) );
		wp_enqueue_script( 'bnsw-widget', $u . 'widget.js', [], filemtime( $p . 'widget.js' ), true );
		wp_enqueue_script( 'bnsw-admin', $u . 'admin.js', [ 'bnsw-widget' ], filemtime( $p . 'admin.js' ), true );
		$defs = [];
		foreach ( self::defs() as $t => $d ) { $defs[] = array_merge( [ 'type' => $t, 'msg' => false ], $d ); }
		wp_add_inline_script( 'bnsw-admin', 'window.BNSW_ADMIN=' . wp_json_encode( [ 'settings' => self::get(), 'defs' => $defs ] ) . ';', 'before' );
	}

	static function page() {
		if ( ! current_user_can( 'manage_options' ) ) { return; }
		?>
		<div class="wrap bnsw-wrap" dir="rtl">
			<h1>دکمه‌های شناور ارتباطی — بهشت نوین</h1>
			<?php if ( isset( $_GET['updated'] ) ) : ?>
				<div class="notice notice-success is-dismissible"><p>تنظیمات ذخیره شد.</p></div>
			<?php endif; ?>
			<form id="bnsw-form" method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
				<input type="hidden" name="action" value="bnsw_save">
				<?php wp_nonce_field( 'bnsw_save' ); ?>
				<input type="hidden" name="bnsw_json" id="bnsw_json" value="">
				<div id="bnsw-app"></div>
			</form>
		</div>
		<?php
	}

	/* ---------- Front ---------- */
	static function href( $c ) {
		$v = trim( (string) $c['value'] );
		if ( '' === $v ) { return ''; }
		$t   = $c['type'];
		$url = (bool) preg_match( '~^https?://~i', $v );
		$id  = ltrim( $v, '@/ ' );
		$bases = [
			'instagram' => 'https://instagram.com/', 'telegram' => 'https://t.me/', 'bale' => 'https://ble.ir/',
			'eitaa' => 'https://eitaa.com/', 'rubika' => 'https://rubika.ir/', 'gap' => 'https://gap.im/',
			'aparat' => 'https://www.aparat.com/', 'youtube' => 'https://youtube.com/@', 'linkedin' => 'https://linkedin.com/in/', 'x' => 'https://x.com/',
		];
		switch ( $t ) {
			case 'phone': return 'tel:' . preg_replace( '/[^\d+]/', '', $v );
			case 'sms':   return 'sms:' . preg_replace( '/[^\d+]/', '', $v );
			case 'email': return is_email( $v ) ? 'mailto:' . $v : '';
			case 'whatsapp':
				if ( $url ) { return esc_url_raw( $v ); }
				$n = preg_replace( '/\D/', '', $v );
				if ( 0 === strpos( $n, '00' ) ) { $n = substr( $n, 2 ); } elseif ( 0 === strpos( $n, '0' ) ) { $n = '98' . substr( $n, 1 ); }
				$u = 'https://wa.me/' . $n;
				if ( ! empty( $c['msg'] ) ) { $u .= '?text=' . rawurlencode( $c['msg'] ); }
				return $u;
			case 'location':
			case 'link':
				return esc_url_raw( $url ? $v : 'https://' . $v );
			default:
				if ( $url ) { return esc_url_raw( $v ); }
				return isset( $bases[ $t ] ) ? esc_url_raw( $bases[ $t ] . $id ) : '';
		}
	}

	static function should_show( $s ) {
		if ( is_admin() || ! $s['enabled'] ) { return false; }
		if ( function_exists( 'is_customize_preview' ) && is_customize_preview() ) { return false; }
		$ids = array_filter( array_map( 'intval', explode( ',', $s['display']['hide_pages'] ) ) );
		if ( $ids && is_singular() && in_array( (int) get_queried_object_id(), $ids, true ) ) { return false; }
		return true;
	}

	static function front_assets() {
		$s = self::get();
		if ( ! self::should_show( $s ) ) { return; }
		$defs = self::defs();
		$ch = [];
		foreach ( $s['channels'] as $c ) {
			if ( empty( $c['enabled'] ) || ! isset( $defs[ $c['type'] ] ) ) { continue; }
			$href = self::href( $c );
			if ( '' === $href ) { continue; }
			$d = $defs[ $c['type'] ];
			$ch[] = [ 'type' => $c['type'], 'href' => $href, 'label' => $c['label'] ? $c['label'] : $d['label'], 'color' => $c['color'] ? $c['color'] : $d['color'], 'icon' => $c['icon'] ];
		}
		if ( ! $ch ) { return; }
		$cfg = [ 'style' => $s['style'], 'position' => $s['position'], 'display' => $s['display'], 'tip' => $s['tip'], 'channels' => $ch, 'custom_css' => $s['custom_css'] ];
		unset( $cfg['display']['hide_pages'] );
		$p = plugin_dir_path( __FILE__ ) . 'assets/';
		$u = plugin_dir_url( __FILE__ ) . 'assets/';
		wp_enqueue_style( 'bnsw-widget', $u . 'widget.css', [], filemtime( $p . 'widget.css' ) );
		wp_enqueue_script( 'bnsw-widget', $u . 'widget.js', [], filemtime( $p . 'widget.js' ), true );
		wp_add_inline_script( 'bnsw-widget', 'window.BNSW_CFG=' . wp_json_encode( $cfg ) . ';', 'before' );
	}
}
BNSW::init();
