=== Sabizz Chatbot Widget ===
Contributors: sabizz
Tags: chatbot, ai, customer support, sabizz, widget
Requires at least: 5.8
Tested up to: 7.1
Requires PHP:      8.0
Stable tag: 1.2.2
License: GPLv2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html

Official connector plugin to embed the Sabizz Link AI chatbot widget into your WordPress site. Requires a paid Sabizz Link plan. No ads included.

== Description ==

Sabizz Chatbot Widget is the official connector plugin to embed the Sabizz Link AI chatbot onto your WordPress site.

Easily integrate a smart AI chatbot on the bottom-right corner of your website without touching any code.

= Features =
* Official connector for Sabizz Link subscribers.
* Simple setup: Just enter your Endpoint URL and Bot ID.
* High Security: Restricted to official domains (*.sabizz.link / *.sabizz.jp) with SSRF protection.
* One-click connection test with security lock mechanism.
* Flexible display control: Entire site or front page only.
* Option to hide the widget for logged-in administrators.
* Ultra lightweight with zero impact on page load speed.

= 3rd-Party Service and Paid Plan Notice =
This plugin relies on the cloud service "Sabizz Link" (https://sabizz.link/) to operate the AI chatbot widget. While this plugin is completely free and ad-free, an active paid subscription with a Bot ID on Sabizz Link is required to use the chatbot.

* Service Provider: Sabizz CO., LTD. (https://sabizz.link/)
* Terms of Service: https://sabizz.link/guide/terms
* Privacy Policy: https://sabizz.link/guide/privacy

= Japanese Description / 日本語説明 =
「Sabizz Chatbot Widget」は、Sabizz Link（https://sabizz.link/）のAIチャットボットをWordPressサイトにワンタッチで埋め込み・常駐できる公式連携プラグインです（プラグイン内広告なし）。
ご利用にはSabizz Linkのチャットボット対応プラン（有料）のご契約が必要です。

== Installation ==

1. Upload the plugin zip file via WordPress admin: Plugins > Add New > Upload Plugin.
2. Activate the plugin through the 'Plugins' menu in WordPress.
3. Go to Settings > Sabizz Chatbot.
4. Enter your Endpoint URL and Bot ID provided by Sabizz Link, then click "🔌 接続テストを実行 (Test Connection)".
5. Once verified (🟢 接続完了), click "設定を保存 (Save Changes)".

== Frequently Asked Questions ==

= Is this plugin free? =
Yes, this WordPress plugin is 100% free and contains no advertisements. However, an active paid subscription on Sabizz Link is required to operate the AI chatbot service.

= Does this plugin display any ads? =
No. There are no advertisements or promotional banners displayed.

== Changelog ==

= 1.2.2 =
* Fixed Plugin Check warnings (added wp_unslash() on inputs and specified version in wp_enqueue_script).

= 1.2.1 =
* Fixed admin script inclusion by migrating inline script to wp_enqueue_script (WordPress.org guidelines compliance).

= 1.2.0 =
* Initial release with secure domain verification and chatbot widget embedding via wp_enqueue_script.
